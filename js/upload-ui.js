// ============================================================================
// UNVR TECH - Scalable Upload UI
// Drag-and-drop zone, file picker, image preview, progress bars,
// per-file controls, and toast integration. Framework-agnostic vanilla JS.
// ============================================================================

class UploadUI {
  constructor(options = {}) {
    this.container = options.container || document.body;
    this.uploadService = options.uploadService || window.getUploadService();
    this.onComplete = options.onComplete || (() => {});
    this.onError = options.onError || (() => {});
    this.onProgress = options.onProgress || (() => {});
    this.accept = options.accept || 'image/*';
    this.multiple = options.multiple !== false;
    this.maxFiles = options.maxFiles || 10;
    this.dragOverClass = options.dragOverClass || 'drag-over';

    this._files = new Map(); // file => { id, element, previewUrl, status }
    this._initServiceListeners();
    this._render();
    this._attachDragDrop();
  }

  /* ---------- Rendering ---------- */

  _render() {
    this.container.innerHTML = '';

    const wrapper = document.createElement('div');
    wrapper.className = 'upload-ui';

    // Drop zone
    const dropZone = document.createElement('div');
    dropZone.className = 'upload-drop-zone';
    dropZone.innerHTML = `
      <div class="upload-drop-content">
        <i class="fas fa-cloud-upload-alt upload-icon"></i>
        <div class="upload-title">Drag &amp; drop files here</div>
        <div class="upload-subtitle">or <button type="button" class="upload-browse">browse files</button></div>
        <div class="upload-hint">${this.multiple ? 'Multiple files supported' : 'Single file only'}</div>
      </div>
      <input type="file" class="upload-file-input" ${this.multiple ? 'multiple' : ''} accept="${this.accept}" style="display:none;">
    `;

    // File list
    const fileList = document.createElement('div');
    fileList.className = 'upload-file-list';

    wrapper.appendChild(dropZone);
    wrapper.appendChild(fileList);
    this.container.appendChild(wrapper);

    this.dropZone = dropZone;
    this.fileList = fileList;
    this.fileInput = dropZone.querySelector('.upload-file-input');
    this.browseBtn = dropZone.querySelector('.upload-browse');

    this.browseBtn.addEventListener('click', () => this.fileInput.click());
    this.fileInput.addEventListener('change', (e) => this._handleFiles(Array.from(e.target.files)));
  }

  _attachDragDrop() {
    const preventDefault = (e) => {
      e.preventDefault();
      e.stopPropagation();
    };
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach((evt) => {
      this.container.addEventListener(evt, preventDefault, false);
    });
    ['dragenter', 'dragover'].forEach((evt) => {
      this.container.addEventListener(evt, () => this.dropZone.classList.add(this.dragOverClass));
    });
    ['dragleave', 'drop'].forEach((evt) => {
      this.container.addEventListener(evt, () => this.dropZone.classList.remove(this.dragOverClass));
    });
    this.container.addEventListener('drop', (e) => {
      const files = Array.from(e.dataTransfer.files).filter((f) => this._isAllowed(f));
      if (files.length) this._handleFiles(files);
    });
  }

  /* ---------- File handling ---------- */

  _isAllowed(file) {
    const accept = this.accept;
    if (!accept) return true;
    const types = accept.split(',').map((t) => t.trim());
    return types.some((t) => {
      if (t.endsWith('/*')) {
        return file.type.startsWith(t.slice(0, -1));
      }
      return file.type === t;
    });
  }

  async _handleFiles(files) {
    if (this._files.size + files.length > this.maxFiles) {
      this._showToast(`Max ${this.maxFiles} files allowed`, 'error');
      return;
    }

    for (const file of files) {
      if (!this._isAllowed(file)) {
        this._showToast(`Unsupported file type: ${file.name}`, 'error');
        continue;
      }
      await this._addFile(file);
    }
    this.fileInput.value = '';
  }

  async _addFile(file) {
    const previewUrl = URL.createObjectURL(file);
    const id = 'file_' + Math.random().toString(36).slice(2, 10);

    const el = document.createElement('div');
    el.className = 'upload-file-item';
    el.id = id;
    el.innerHTML = `
      <div class="upload-file-preview">
        <img src="${previewUrl}" alt="${file.name}" class="upload-file-thumb">
        <div class="upload-file-progress-bg">
          <div class="upload-file-progress-bar" style="width:0%"></div>
        </div>
        <div class="upload-file-status">Queued</div>
      </div>
      <div class="upload-file-info">
        <div class="upload-file-name">${this._escape(file.name)}</div>
        <div class="upload-file-size">${this._formatSize(file.size)}</div>
      </div>
      <div class="upload-file-actions">
        <button type="button" class="upload-btn cancel" title="Cancel"><i class="fas fa-times"></i></button>
      </div>
    `;

    this.fileList.appendChild(el);

    const btnCancel = el.querySelector('.upload-btn.cancel');
    btnCancel.addEventListener('click', () => this._removeFile(id));

    this._files.set(id, {
      file,
      element: el,
      previewUrl,
      id,
      status: 'queued',
      progress: 0,
      serviceJob: null,
    });

    // Start upload immediately
    this._startUpload(id);
  }

  async _startUpload(id) {
    const entry = this._files.get(id);
    if (!entry) return;

    const { file } = entry;
    const bucket = this._detectBucket(file);
    const referenceType = this._detectReferenceType(bucket);

    entry.serviceJob = this.uploadService.uploadImage(file, {
      bucket,
      referenceType,
      referenceId: null,
      onProgress: (pct) => this._updateProgress(id, pct),
    });

    entry.serviceJob.then((result) => {
      entry.status = 'completed';
      entry.result = result;
      this._updateStatus(id, 'Done');
      this._updateProgress(id, 100);
      this.onComplete(entry, result);
    }).catch((error) => {
      entry.status = 'failed';
      this._updateStatus(id, 'Failed');
      this.onError(entry, error);
      this._showToast(`Upload failed: ${error.message}`, 'error');
    });
  }

  _updateProgress(id, pct) {
    const entry = this._files.get(id);
    if (!entry) return;
    entry.progress = pct;
    const bar = entry.element.querySelector('.upload-file-progress-bar');
    if (bar) bar.style.width = `${pct}%`;
    this.onProgress(entry, pct);
  }

  _updateStatus(id, text) {
    const entry = this._files.get(id);
    if (!entry) return;
    const statusEl = entry.element.querySelector('.upload-file-status');
    if (statusEl) statusEl.textContent = text;
  }

  _removeFile(id) {
    const entry = this._files.get(id);
    if (!entry) return;
    if (entry.serviceJob && entry.serviceJob.id) {
      this.uploadService.abort(entry.serviceJob.id);
    }
    URL.revokeObjectURL(entry.previewUrl);
    entry.element.remove();
    this._files.delete(id);
  }

  /* ---------- Helpers ---------- */

  _detectBucket(file) {
    if (file.type.startsWith('image/')) {
      if (file.size <= 5 * 1024 * 1024) return window.UPLOAD_CONFIG.buckets.avatar;
      return window.UPLOAD_CONFIG.buckets.courseThumbnail;
    }
    return window.UPLOAD_CONFIG.buckets.general;
  }

  _detectReferenceType(bucket) {
    if (bucket === window.UPLOAD_CONFIG.buckets.avatar) return 'avatar';
    if (bucket === window.UPLOAD_CONFIG.buckets.courseThumbnail) return 'course-thumbnail';
    return 'other';
  }

  _escape(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  _formatSize(bytes) {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  _showToast(message, type = 'info') {
    const existing = document.querySelector('.toast-message');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = `toast-message toast-${type}`;
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed; top: 20px; right: 20px; padding: 1rem 1.5rem;
      border-radius: 8px; color: white; font-weight: 500; z-index: 10000;
      animation: slideIn 0.3s ease; max-width: 350px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#0066cc'};
    `;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.animation = 'slideOut 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  /* ---------- Public API ---------- */

  getResults() {
    return Array.from(this._files.values()).filter((f) => f.status === 'completed').map((f) => f.result);
  }

  getStats() {
    const total = this._files.size;
    const completed = Array.from(this._files.values()).filter((f) => f.status === 'completed').length;
    const failed = Array.from(this._files.values()).filter((f) => f.status === 'failed').length;
    const uploading = Array.from(this._files.values()).filter((f) => f.status === 'queued' || f.progress < 100).length;
    return { total, completed, failed, uploading };
  }

  destroy() {
    this._files.forEach((entry) => URL.revokeObjectURL(entry.previewUrl));
    this._files.clear();
    if (this.container) this.container.innerHTML = '';
  }
}

window.UploadUI = UploadUI;
