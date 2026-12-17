// ============================================================================
// UNVR TECH - Scalable Upload Configuration
// Centralized config for all upload buckets, limits, and behavior.
// Edit here to change limits, buckets, compression, chunking, retry policy.
// ============================================================================

window.UPLOAD_CONFIG = {
  // Supabase Storage bucket names
  buckets: {
    avatar: 'avatars',
    courseThumbnail: 'course-thumbnails',
    document: 'documents',
    general: 'general',
  },

  // Per-bucket file size limits (in bytes)
  maxFileSize: {
    avatar: 5 * 1024 * 1024,        // 5 MB
    courseThumbnail: 10 * 1024 * 1024, // 10 MB
    document: 25 * 1024 * 1024,     // 25 MB
    general: 50 * 1024 * 1024,      // 50 MB
  },

  // Allowed MIME types per bucket
  allowedMimeTypes: {
    avatar: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif'],
    courseThumbnail: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    document: ['application/pdf', 'image/jpeg', 'image/png', 'image/webp', 'text/plain', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
    general: ['image/*', 'application/pdf', 'text/*', 'application/*'],
  },

  // Image optimization: max output dimensions (px). Images larger are resized down before upload.
  maxImageDimensions: {
    avatar: { width: 800, height: 800 },
    courseThumbnail: { width: 1200, height: 630 },
    document: null,
    general: null,
  },

  // JPEG/WebP compression quality (0-1). Lower = smaller file, lower quality.
  compressionQuality: {
    avatar: 0.85,
    courseThumbnail: 0.85,
    document: null,
    general: null,
  },

  // Chunked upload threshold (bytes). Files larger than this are split into chunks.
  chunkThreshold: 5 * 1024 * 1024, // 5 MB

  // Chunk size for chunked uploads (bytes)
  chunkSize: 1 * 1024 * 1024, // 1 MB

  // Maximum concurrent uploads in the queue
  maxConcurrentUploads: 3,

  // Retry policy for failed upload chunks / requests
  retry: {
    maxRetries: 3,
    baseDelayMs: 500,
    backoffFactor: 2,
    retryableStatuses: [408, 429, 500, 502, 503, 504],
  },

  // Storage path templates per reference type
  pathTemplates: {
    avatar: (userId, fileName) => `avatars/${userId}/${Date.now()}_${sanitizeFileName(fileName)}`,
    courseThumbnail: (courseId, fileName) => `course-thumbnails/${courseId}/${Date.now()}_${sanitizeFileName(fileName)}`,
    document: (userId, fileName) => `documents/${userId}/${Date.now()}_${sanitizeFileName(fileName)}`,
    general: (userId, fileName) => `general/${userId || 'anonymous'}/${Date.now()}_${sanitizeFileName(fileName)}`,
  },

  // Whether buckets are public (allows direct public URL access without signed URL)
  publicBuckets: ['avatars', 'course-thumbnails'],

  // Offline queue: store failed uploads in IndexedDB and retry on reconnect
  enableOfflineQueue: true,

  // Debug logging
  debug: false,
};

// Sanitize a file name for safe storage paths (prevents path traversal, weird chars)
function sanitizeFileName(fileName) {
  if (!fileName) return 'file';
  return String(fileName)
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .replace(/\.{2,}/g, '.')
    .slice(0, 120);
}

function logDebug(...args) {
  if (window.UPLOAD_CONFIG.debug) {
    console.log('[UploadService]', ...args);
  }
}
