/**
 * Awards API Module
 * Complete implementation matching backend Awards endpoints
 * Based on OpenAPI specification
 */

import { apiClient } from './client';
import type {
  AwardDto,
  CreateAwardFormRequestDto,
  UpdateAwardFormRequestDto,
  AwardQueryParams,
  AwardDtoApiResponse,
  AwardDtoListApiResponse,
  BooleanApiResponse
} from '../types/api';

export const awardsApi = {
  // Public endpoints
  async getAwards(params?: AwardQueryParams): Promise<AwardDto[]> {
    const queryParams = new URLSearchParams();
    
    if (params?.isPublished !== undefined) {
      queryParams.append('isPublished', params.isPublished.toString());
    }
    
    const queryString = queryParams.toString();
    const url = `/Awards${queryString ? `?${queryString}` : ''}`;
    
    const response = await apiClient.get<AwardDtoListApiResponse>(url);
    
    // Handle ApiResponse wrapper format
    if (response && typeof response === 'object' && 'ok' in response) {
      if (response.ok && response.data) {
        return Array.isArray(response.data) ? response.data : [];
      } else {
        throw new Error(response.error?.message || 'Failed to fetch awards');
      }
    }
    
    // Handle direct array response (fallback for backward compatibility)
    return Array.isArray(response) ? response : [];
  },

  async getAward(id: string): Promise<AwardDto> {
    const response = await apiClient.get<AwardDtoApiResponse>(`/Awards/${id}`);
    
    // Handle ApiResponse wrapper format
    if (response && typeof response === 'object' && 'ok' in response) {
      if (response.ok && response.data) {
        return response.data;
      } else {
        throw new Error(response.error?.message || 'Failed to fetch award');
      }
    }
    
    // Handle direct response (fallback for backward compatibility)
    return response as AwardDto;
  },

  getAwardImageUrl(id: string): string {
    // Use the same base URL logic as the environment config
    const baseUrl = import.meta.env.PROD 
      ? (import.meta.env.VITE_API_BASE_URL || 'https://elzahygroupback.premiumasp.net/api')
      : (import.meta.env.VITE_API_BASE_URL || window.location.origin + '/api');
    return `${baseUrl}/Awards/${id}/image`;
  },

  // Admin endpoints
  async createAward(data: CreateAwardFormRequestDto): Promise<AwardDto> {
    // Use FormData for multipart/form-data as specified in the API
    const formData = new FormData();
    
    // Required fields
    formData.append('Name', data.name);
    formData.append('GivenBy', data.givenBy);
    formData.append('DateReceived', data.dateReceived);
    
    // Optional fields
    if (data.description) {
      formData.append('Description', data.description);
    }
    if (data.certificateUrl) {
      formData.append('CertificateUrl', data.certificateUrl);
    }
    if (data.isPublished !== undefined) {
      formData.append('IsPublished', data.isPublished.toString());
    }
    if (data.sortOrder !== undefined) {
      formData.append('SortOrder', data.sortOrder.toString());
    }
    if (data.image) {
      formData.append('Image', data.image);
    }

    const response = await apiClient.post<AwardDtoApiResponse>('/Awards', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    
    // Handle ApiResponse wrapper format
    if (response && typeof response === 'object' && 'ok' in response) {
      if (response.ok && response.data) {
        return response.data;
      } else {
        throw new Error(response.error?.message || 'Failed to create award');
      }
    }
    
    return response as AwardDto;
  },

  async updateAward(id: string, data: UpdateAwardFormRequestDto): Promise<AwardDto> {
    // Use FormData for multipart/form-data as specified in the API
    const formData = new FormData();
    
    // Optional fields for update
    if (data.name) {
      formData.append('Name', data.name);
    }
    if (data.givenBy) {
      formData.append('GivenBy', data.givenBy);
    }
    if (data.dateReceived) {
      formData.append('DateReceived', data.dateReceived);
    }
    if (data.description) {
      formData.append('Description', data.description);
    }
    if (data.certificateUrl) {
      formData.append('CertificateUrl', data.certificateUrl);
    }
    if (data.isPublished !== undefined) {
      formData.append('IsPublished', data.isPublished.toString());
    }
    if (data.sortOrder !== undefined) {
      formData.append('SortOrder', data.sortOrder.toString());
    }
    if (data.removeImage !== undefined) {
      formData.append('RemoveImage', data.removeImage.toString());
    }
    if (data.image) {
      formData.append('Image', data.image);
    }

    const response = await apiClient.put<AwardDtoApiResponse>(`/Awards/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    
    // Handle ApiResponse wrapper format
    if (response && typeof response === 'object' && 'ok' in response) {
      if (response.ok && response.data) {
        return response.data;
      } else {
        throw new Error(response.error?.message || 'Failed to update award');
      }
    }
    
    return response as AwardDto;
  },

  async deleteAward(id: string): Promise<boolean> {
    const response = await apiClient.delete<BooleanApiResponse>(`/Awards/${id}`);
    
    // Handle ApiResponse wrapper format
    if (response && typeof response === 'object' && 'ok' in response) {
      if (response.ok) {
        return response.data ?? true;
      } else {
        throw new Error(response.error?.message || 'Failed to delete award');
      }
    }
    
    return Boolean(response);
  }
};

export default awardsApi;