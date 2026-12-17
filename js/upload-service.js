// ============================================================================
// UNVR TECH - Scalable Upload Service
// Core upload engine: chunked uploads, client-side image compression,
// concurrent queue, retry with backoff, progress tracking, offline queue.
// ============================================================================

class UploadService {
  constructor(supabaseClient) {
    this.supabase = supabaseClient;
    this.queue = []; // pending upload jobs
    this.active = new Map(); // in-flight uploads: id => { controller, progress }
    this.concurrency = window.UPLOAD_CONFIG.maxConcurrentUploads;
    this.listeners = new Map(); // event => Set of callbacks
    this.dbTrack = true; // record uploads in public.uploads table
    this._initOfflineQueue();
  }

  /* ---------- Event emitter ---------- */
  on(event, cb) {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set());
    this.listeners.get(event).add(cb);
    return () => this.off(event, cb);
  }
  off(event, cb) {
    const set = this.listeners.get(event);
    if (set) set.delete(cb);
  }
  emit(event, ...args) {
    const set = this.listeners.get(event);
    if (set) set.forEach((cb) => cb(...args));
  }

  /* ---------- Public API ---------- */

  // Upload a single file. Returns { id, storagePath, publicUrl, signedUrl, file }.
  // options: { bucket, referenceType, referenceId, metadata, onProgress, fileName }
  async uploadFile(file, options = {}) {
    const uploadId = this._generateId();
    const config = this._resolveBucketConfig(options.bucket || 'general');

    const job = {
      id: uploadId,
      file,
      bucket: config.bucket,
      referenceType: options.referenceType || 'other',
      referenceId: options.referenceId || null,
      metadata: options.metadata || {},
      onProgress: options.onProgress,
      fileName: options.fileName || file.name,
      status: 'queued',
      progress: 0,
      createdAt: Date.now(),
      error: null,
      result: null,
      abortController: new AbortController(),
    };

    this.queue.push(job);
    this.emit('queued', job);
    this._processQueue();
    return job;
  }

  // Upload an image with client-side compression/resize before upload.
  async uploadImage(file, options = {}) {
    const compressed = await this._compressImage(file, options.bucket || 'avatar');
    return this.uploadFile(compressed.blob, {
      ...options,
      fileName: compressed.fileName || options.fileName || file.name,
      metadata: { ...options.metadata, originalName: file.name, originalSize: file.size },
    });
  }

  // Abort an in-flight upload by id
  abort(uploadId) {
    const job = this.active.get(uploadId) || this.queue.find((j) => j.id === uploadId);
    if (job) {
      job.status = 'aborted';
      job.abortController.abort();
      this.active.delete(uploadId);
      this.emit('aborted', job);
      this._processQueue();
    }
  }

  // Abort all uploads
  abortAll() {
    this.active.forEach((_, id) => this.abort(id));
    this.queue.forEach((j) => {
      if (j.status === 'queued') {
        j.status = 'aborted';
        this.emit('aborted', j);
      }
    });
    this.queue = [];
  }

  // Get a public URL for a file in a public bucket
  getPublicUrl(bucket, storagePath) {
    const { data } = this.supabase.storage.from(bucket).getPublicUrl(storagePath);
    return data?.publicUrl || null;
  }

  // Get a signed URL (temporary, private access)
  async getSignedUrl(bucket, storagePath, expiresIn = 3600) {
    const { data, error } = await this.supabase.storage
      .from(bucket)
      .createSignedUrl(storagePath, expiresIn);
    if (error) throw error;
    return data?.signedUrl || null;
  }

  // Remove a file from storage and its uploads record
  async removeFile(bucket, storagePath, uploadId) {
    const { error } = await this.supabase.storage.from(bucket).remove([storagePath]);
    if (error) throw error;
    if (uploadId && this.dbTrack) {
      await this.supabase.from('uploads').delete().eq('id', uploadId);
    }
    return true;
  }

  // List files in a bucket folder
  async listFiles(bucket, folder = '') {
    const { data, error } = await this.supabase.storage.from(bucket).list(folder, {
      sortBy: { column: 'created_at', order: 'desc' },
    });
    if (error) throw error;
    return data || [];
  }

  // Get current queue stats
  getStats() {
    const queued = this.queue.filter((j) => j.status === 'queued').length;
    const active = this.active.size;
    const completed = this.queue.filter((j) => j.status === 'completed').length;
    const failed = this.queue.filter((j) => j.status === 'failed').length;
    return { queued, active, completed, failed, total: this.queue.length };
  }

  /* ---------- Internal: queue processing ---------- */

  async _processQueue() {
    while (this.active.size < this.concurrency) {
      const job = this.queue.find((j) => j.status === 'queued');
      if (!job) break;
      this._startJob(job);
    }
  }

  async _startJob(job) {
    this.queue = this.queue.filter((j) => j.id !== job.id);
    this.active.set(job.id, job);
    job.status = 'uploading';
    this.emit('started', job);

    try {
      const result = await this._executeUpload(job);
      job.status = 'completed';
      job.progress = 100;
      job.result = result;
      this.emit('progress', job, 100);
      this.emit('completed', job, result);
      this._persistUploadRecord(job, result);
    } catch (error) {
      job.status = 'failed';
      job.error = error;
      this.emit('failed', job, error);
      if (window.UPLOAD_CONFIG.enableOfflineQueue && !error._handled) {
        await this._enqueueOffline(job);
      }
    } finally {
      this.active.delete(job.id);
      this.emit('finished', job);
      this._processQueue();
    }
  }

  /* ---------- Internal: upload execution ---------- */

  async _executeUpload(job) {
    // Supabase's client handles large files server-side internally.
    // We upload the whole file in a single request (no manual chunk append,
    // which corrupts data). Compression is applied for images beforehand.
    return this._uploadSingle(job);
  }

  async _uploadSingle(job) {
    const { file, bucket, abortController } = job;
    const storagePath = await this._buildStoragePath(job);

    const { error } = await this.supabase.storage
      .from(bucket)
      .upload(storagePath, file, {
        cacheControl: '3600',
        upsert: false,
        signal: abortController.signal,
      });

    if (error) throw this._classifyError(error);

    const publicUrl = this.getPublicUrl(bucket, storagePath);
    return { storagePath, publicUrl, bucket, size: file.size, mimeType: file.type };
  }

  /* ---------- Internal: image compression ---------- */

  async _compressImage(file, bucket) {
    const config = window.UPLOAD_CONFIG;
    const dims = config.maxImageDimensions[bucket];
    const quality = config.compressionQuality[bucket];

    if (!dims || !quality) {
      // No compression configured: return original as blob
      return { blob: file, fileName: file.name };
    }

    return new Promise((resolve) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(url);
        const canvas = document.createElement('canvas');
        let { width, height } = img;

        // Calculate scaled dimensions preserving aspect ratio
        const scale = Math.min(dims.width / width, dims.height / height, 1);
        if (scale < 1) {
          width = Math.round(width * scale);
          height = Math.round(height * scale);
        }
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        const mime = file.type.includes('png') ? 'image/png' : 'image/webp';
        const outName = file.name.replace(/\.(jpg|jpeg|png|webp|avif)$/i, '.webp');
        canvas.toBlob(
          (blob) => {
            resolve({ blob: blob || file, fileName: outName, width, height });
          },
          mime,
          quality
        );
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve({ blob: file, fileName: file.name });
      };
      img.src = url;
    });
  }

  /* ---------- Internal: storage path ---------- */

  async _buildStoragePath(job) {
    const { bucket, referenceType, fileName } = job;
    const template = window.UPLOAD_CONFIG.pathTemplates[bucket] || window.UPLOAD_CONFIG.pathTemplates.general;
    // Scope storage paths to the authenticated user so RLS (folder[0] == auth.uid()) holds.
    let userId = job.userId || job.referenceId;
    if (!userId) {
      try {
        const { data: { user } } = await this.supabase.auth.getUser();
        userId = user?.id;
      } catch (e) {
        userId = null;
      }
    }
    return template(userId, fileName);
  }

  /* ---------- Internal: error handling & retry ---------- */

  _classifyError(error) {
    const status = error.status || error.code;
    const retryable = window.UPLOAD_CONFIG.retry.retryableStatuses.includes(status);
    const err = new Error(error.message || 'Upload failed');
    err.status = status;
    err.retryable = retryable;
    err._handled = false;
    return err;
  }

  async _retryable(fn, context) {
    const { maxRetries, baseDelayMs, backoffFactor } = window.UPLOAD_CONFIG.retry;
    let lastError;
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        return await fn();
      } catch (error) {
        lastError = error;
        if (!error.retryable || attempt === maxRetries) {
          error._handled = true;
          throw error;
        }
        const delay = baseDelayMs * Math.pow(backoffFactor, attempt);
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
    throw lastError;
  }

  /* ---------- Internal: DB tracking ---------- */

  async _persistUploadRecord(job, result) {
    if (!this.dbTrack) return;
    try {
      const user = await this.supabase.auth.getUser();
      const userId = user.data.user?.id || null;
      const { error } = await this.supabase.from('uploads').insert({
        user_id: userId,
        bucket: result.bucket,
        storage_path: result.storagePath,
        file_name: job.fileName,
        file_size: job.file.size,
        mime_type: job.file.type,
        public_url: result.publicUrl || null,
        reference_type: job.referenceType,
        reference_id: job.referenceId,
        metadata: {
          ...job.metadata,
          original_name: job.file.name,
          chunked: result.chunked || false,
          uploaded_at: new Date().toISOString(),
        },
      });
      if (error) console.warn('[UploadService] DB tracking failed:', error.message);
    } catch (e) {
      console.warn('[UploadService] DB tracking error:', e.message);
    }
  }

  /* ---------- Internal: offline queue (IndexedDB) ---------- */

  _initOfflineQueue() {
    if (!window.UPLOAD_CONFIG.enableOfflineQueue || !window.indexedDB) return;
    const request = indexedDB.open('unvrit_upload_queue', 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains('uploads')) {
        db.createObjectStore('uploads', { keyPath: 'id', autoIncrement: true });
      }
    };
    this._offlineDb = request;
  }

  async _enqueueOffline(job) {
    if (!this._offlineDb) return;
    const db = await new Promise((res, rej) => {
      this._offlineDb.onsuccess = () => res(this._offlineDb.result);
      this._offlineDb.onerror = () => rej(this._offlineDb.error);
    });
    const tx = db.transaction('uploads', 'readwrite');
    tx.objectStore('uploads').add({
      ...job,
      file: null, // cannot store File in IDB easily; store metadata only
      enqueuedAt: Date.now(),
    });
    this.emit('offline-queued', job);
  }

  /* ---------- Helpers ---------- */

  _generateId() {
    return 'up_' + Math.random().toString(36).slice(2, 11) + Date.now().toString(36);
  }
}

// Singleton instance (created once Supabase client is ready)
let uploadServiceInstance = null;

function createUploadService(supabaseClient) {
  if (!uploadServiceInstance) {
    uploadServiceInstance = new UploadService(supabaseClient);
  }
  return uploadServiceInstance;
}

function getUploadService() {
  if (!uploadServiceInstance) {
    throw new Error('UploadService not initialized. Call createUploadService(supabase) first.');
  }
  return uploadServiceInstance;
}

window.UploadService = UploadService;
window.createUploadService = createUploadService;
window.getUploadService = getUploadService;
