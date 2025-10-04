/**
 * Storage API Module
 * File storage management endpoints
 */

import { apiClient } from './client';

// Storage DTOs
export interface StorageStatsDto {
  totalSize: number;
  imageSize: number;
  videoSize: number;
  documentSize: number;
  imageCount: number;
  videoCount: number;
  documentCount: number;
  totalFiles: number;
  storageLimit: number;
  usagePercentage: number;
}

export interface FileInfoDto {
  fileName: string;
  filePath: string;
  fileSize: number;
  contentType: string;
  category: string;
  createdAt: string;
  modifiedAt: string;
  webUrl: string;
}

export interface CleanupResultDto {
  orphanedFilesCount: number;
  totalSizeFreed: number;
  orphanedFiles: string[];
}

export const storageApi = {
  // Get storage statistics
  async getStorageStats(): Promise<StorageStatsDto> {
    const response = await apiClient.get<StorageStatsDto>('/Storage/stats');
    return response;
  },

  // Get all files with optional category filter
  async getStorageFiles(category?: string): Promise<FileInfoDto[]> {
    const params = category ? { category } : {};
    const response = await apiClient.get<FileInfoDto[]>('/Storage/files', { params });
    return response;
  },

  // Delete a specific file
  async deleteFile(filePath: string): Promise<boolean> {
    const response = await apiClient.delete<boolean>(`/Storage/files/${encodeURIComponent(filePath)}`);
    return response;
  },

  // Cleanup orphaned files
  async cleanupOrphanedFiles(): Promise<CleanupResultDto> {
    const response = await apiClient.get<CleanupResultDto>('/Storage/cleanup');
    return response;
  }
};

export default storageApi;
