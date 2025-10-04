/**
 * Media API Module
 * Media files management endpoints
 */

import { apiClient } from './client';

// Media DTOs
export interface MediaFileDto {
  fileName: string;
  filePath: string;
  fileSize: number;
  contentType: string;
  category: string;
  createdAt: string;
  modifiedAt: string;
  webUrl: string;
  thumbnailUrl?: string;
}

export interface MediaStatsDto {
  imageCount: number;
  videoCount: number;
  totalFiles: number;
  imageSize: number;
  videoSize: number;
  totalSize: number;
}

export interface BulkDeleteRequestDto {
  filePaths: string[];
}

export interface BulkDeleteResultDto {
  deletedFiles: string[];
  failedFiles: string[];
  deletedCount: number;
  failedCount: number;
  totalSizeFreed: number;
}

export const mediaApi = {
  // Get images with pagination
  async getImages(page: number = 1, pageSize: number = 50): Promise<MediaFileDto[]> {
    const response = await apiClient.get<MediaFileDto[]>('/Media/images', {
      params: { page, pageSize }
    });
    return response;
  },

  // Get videos with pagination
  async getVideos(page: number = 1, pageSize: number = 50): Promise<MediaFileDto[]> {
    const response = await apiClient.get<MediaFileDto[]>('/Media/videos', {
      params: { page, pageSize }
    });
    return response;
  },

  // Get media statistics
  async getMediaStats(): Promise<MediaStatsDto> {
    const response = await apiClient.get<MediaStatsDto>('/Media/stats');
    return response;
  },

  // Delete an image
  async deleteImage(filePath: string): Promise<boolean> {
    const response = await apiClient.delete<boolean>(`/Media/images/${encodeURIComponent(filePath)}`);
    return response;
  },

  // Delete a video
  async deleteVideo(filePath: string): Promise<boolean> {
    const response = await apiClient.delete<boolean>(`/Media/videos/${encodeURIComponent(filePath)}`);
    return response;
  },

  // Bulk delete media files
  async bulkDeleteMedia(request: BulkDeleteRequestDto): Promise<BulkDeleteResultDto> {
    const response = await apiClient.post<BulkDeleteResultDto>('/Media/bulk-delete', request);
    return response;
  }
};

export default mediaApi;
