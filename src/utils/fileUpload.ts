/**
 * Enhanced File Upload Utility with Progress Tracking
 * Handles file uploads with detailed progress monitoring
 */

import { useNotifications } from '../components/NotificationSystem';
import { useActivityTracking } from '../context/ActivityLogger';
import { config } from '../config/env';

export interface UploadProgress {
  progress: number;
  status: 'uploading' | 'processing' | 'completed' | 'error';
  fileName: string;
  fileSize: number;
  uploadedBytes: number;
  speed?: number;
  estimatedTime?: number;
}

export interface UploadOptions {
  onProgress?: (progress: UploadProgress) => void;
  onSuccess?: (response: any) => void;
  onError?: (error: Error) => void;
  onCancel?: () => void;
  maxFileSize?: number; // in bytes
  allowedTypes?: string[];
  chunkSize?: number; // in bytes
  fieldName?: string; // Custom field name for the file in FormData
}

export class FileUploadManager {
  private notifications: ReturnType<typeof useNotifications>;
  private activityTracking: ReturnType<typeof useActivityTracking>;
  private activeUploads: Map<string, AbortController> = new Map();

  constructor(
    notifications: ReturnType<typeof useNotifications>,
    activityTracking: ReturnType<typeof useActivityTracking>
  ) {
    this.notifications = notifications;
    this.activityTracking = activityTracking;
  }

  async uploadFile(
    file: File,
    endpoint: string,
    options: UploadOptions = {}
  ): Promise<any> {
    const {
      onProgress,
      onSuccess,
      onError,
      onCancel,
      maxFileSize = 100 * 1024 * 1024, // 100MB default
      allowedTypes = [],
      chunkSize = 1024 * 1024, // 1MB chunks
      fieldName = 'file' // Default field name
    } = options;

    // Validate file
    if (file.size > maxFileSize) {
      const error = new Error(`File size exceeds maximum allowed size of ${this.formatBytes(maxFileSize)}`);
      this.handleError(file.name, error, onError);
      return;
    }

    if (allowedTypes.length > 0 && !allowedTypes.includes(file.type)) {
      const error = new Error(`File type ${file.type} is not allowed`);
      this.handleError(file.name, error, onError);
      return;
    }

    const uploadId = `${file.name}-${Date.now()}`;
    const abortController = new AbortController();
    this.activeUploads.set(uploadId, abortController);

    // Track upload start
    this.activityTracking.trackFileUpload(file.name, file.size, true);
    
    // Create progress notification
    this.notifications.progress(uploadId, 'Uploading File', {
      progress: 0,
      status: 'uploading',
      fileName: file.name,
      fileSize: file.size,
      uploadedBytes: 0,
      onCancel: () => {
        abortController.abort();
        this.activeUploads.delete(uploadId);
        this.notifications.removeNotification(uploadId);
        onCancel?.();
      }
    });

    try {
      const result = await this.performUpload(file, endpoint, {
        uploadId,
        abortController,
        chunkSize,
        fieldName,
        onProgress: (progress) => {
          // Update notification
          this.notifications.progress(uploadId, 'Uploading File', {
            progress: progress.progress,
            status: progress.status,
            fileName: progress.fileName,
            fileSize: progress.fileSize,
            uploadedBytes: progress.uploadedBytes,
            speed: progress.speed,
            estimatedTime: progress.estimatedTime,
            onCancel: () => {
              abortController.abort();
              this.activeUploads.delete(uploadId);
              this.notifications.removeNotification(uploadId);
              onCancel?.();
            }
          });

          // Call user callback
          onProgress?.(progress);
        }
      });

      // Mark as completed
      this.notifications.progress(uploadId, 'Upload Complete', {
        progress: 100,
        status: 'completed',
        fileName: file.name,
        fileSize: file.size,
        uploadedBytes: file.size
      });

      // Remove notification after 3 seconds
      setTimeout(() => {
        this.notifications.removeNotification(uploadId);
      }, 3000);

      this.activeUploads.delete(uploadId);
      onSuccess?.(result);
      return result;

    } catch (error) {
      this.handleError(file.name, error as Error, onError, uploadId);
      this.activeUploads.delete(uploadId);
      throw error;
    }
  }

  private async performUpload(
    file: File,
    endpoint: string,
    options: {
      uploadId: string;
      abortController: AbortController;
      chunkSize: number;
      fieldName: string;
      onProgress: (progress: UploadProgress) => void;
    }
  ): Promise<any> {
    const { abortController, fieldName, onProgress } = options;
    
    const formData = new FormData();
    formData.append(fieldName, file);

    const startTime = Date.now();
    let lastProgressTime = startTime;
    let lastUploadedBytes = 0;

    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();

      // Handle upload progress
      xhr.upload.addEventListener('progress', (event) => {
        if (event.lengthComputable) {
          const currentTime = Date.now();
          const timeDiff = (currentTime - lastProgressTime) / 1000; // seconds
          const bytesDiff = event.loaded - lastUploadedBytes;
          
          const speed = timeDiff > 0 ? bytesDiff / timeDiff : 0;
          const progress = (event.loaded / event.total) * 100;
          const estimatedTime = speed > 0 ? (event.total - event.loaded) / speed : 0;

          onProgress({
            progress,
            status: 'uploading',
            fileName: file.name,
            fileSize: event.total,
            uploadedBytes: event.loaded,
            speed,
            estimatedTime
          });

          lastProgressTime = currentTime;
          lastUploadedBytes = event.loaded;
        }
      });

      // Handle completion
      xhr.addEventListener('load', () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            const response = JSON.parse(xhr.responseText);
            resolve(response);
          } catch {
            resolve(xhr.responseText);
          }
        } else {
          reject(new Error(`Upload failed with status ${xhr.status}: ${xhr.statusText}`));
        }
      });

      // Handle errors
      xhr.addEventListener('error', () => {
        reject(new Error('Upload failed due to network error'));
      });

      // Handle abort
      xhr.addEventListener('abort', () => {
        reject(new Error('Upload was cancelled'));
      });

      // Set up abort controller
      abortController.signal.addEventListener('abort', () => {
        xhr.abort();
      });

      // Start upload with auth header
      xhr.open('POST', endpoint);
      // Attach Bearer token if available
      try {
        const token = localStorage.getItem(config.authKeys.accessToken);
        if (token) {
          xhr.setRequestHeader('Authorization', `Bearer ${token}`);
        }
      } catch (_) {
        // ignore storage access errors
      }
      xhr.setRequestHeader('Accept', 'application/json');
      // Do not set Content-Type for FormData; browser will add boundary
      xhr.withCredentials = false;
      xhr.send(formData);
    });
  }

  private handleError(
    fileName: string,
    error: Error,
    onError?: (error: Error) => void,
    uploadId?: string
  ) {
    // Track failed upload
    this.activityTracking.trackFileUpload(fileName, 0, false, error.message);

    // Show error notification
    if (uploadId) {
      this.notifications.progress(uploadId, 'Upload Failed', {
        progress: 0,
        status: 'error',
        fileName,
        fileSize: 0,
        uploadedBytes: 0,
        onRetry: () => {
          // Retry logic could be implemented here
          this.notifications.removeNotification(uploadId);
        }
      });

      // Remove error notification after 5 seconds
      setTimeout(() => {
        this.notifications.removeNotification(uploadId);
      }, 5000);
    } else {
      this.notifications.error('Upload Failed', error.message);
    }

    onError?.(error);
  }

  private formatBytes(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  // Cancel all active uploads
  cancelAllUploads(): void {
    this.activeUploads.forEach((controller, uploadId) => {
      controller.abort();
      this.notifications.removeNotification(uploadId);
    });
    this.activeUploads.clear();
  }

  // Get active upload count
  getActiveUploadCount(): number {
    return this.activeUploads.size;
  }
}

// Hook for using the file upload manager
export const useFileUpload = () => {
  const notifications = useNotifications();
  const activityTracking = useActivityTracking();
  
  return new FileUploadManager(notifications, activityTracking);
};

export default FileUploadManager;
