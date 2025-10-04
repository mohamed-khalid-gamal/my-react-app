/**
 * Contact API Module
 * Complete implementation matching backend Contact endpoints
 * Based on OpenAPI specification
 */

import { apiClient } from './client';
import type {
  ContactMessageDto,
  CreateContactMessageRequestDto,
  UpdateContactMessageRequestDto,
  ContactQueryParams,
  ContactMessageDtoApiResponse,
  ContactMessageDtoPagedResponseApiResponse,
  BooleanApiResponse
} from '../types/api';

export const contactApi = {
  // Public endpoint
  async createContactMessage(data: CreateContactMessageRequestDto): Promise<ContactMessageDto> {
    const response = await apiClient.postPublic<ContactMessageDto>('/Contact', data);
    return response;
  },

  // Admin endpoints
  async getContactMessages(params?: ContactQueryParams): Promise<{ data: ContactMessageDto[], totalCount: number, pageNumber: number, pageSize: number, totalPages: number, hasPrevious: boolean, hasNext: boolean, nextPage?: number, prevPage?: number }> {
    const queryParams = new URLSearchParams();
    
    if (params?.FromDate) {
      queryParams.append('FromDate', params.FromDate);
    }
    if (params?.ToDate) {
      queryParams.append('ToDate', params.ToDate);
    }
    if (params?.IsRead !== undefined) {
      queryParams.append('IsRead', params.IsRead.toString());
    }
    if (params?.IsReplied !== undefined) {
      queryParams.append('IsReplied', params.IsReplied.toString());
    }
    if (params?.SortBy) {
      queryParams.append('SortBy', params.SortBy);
    }
    if (params?.SortDescending !== undefined) {
      queryParams.append('SortDescending', params.SortDescending.toString());
    }
    if (params?.Page !== undefined) {
      queryParams.append('Page', params.Page.toString());
    }
    if (params?.PageSize !== undefined) {
      queryParams.append('PageSize', params.PageSize.toString());
    }
    
    const queryString = queryParams.toString();
    const url = `/Contact${queryString ? `?${queryString}` : ''}`;
    
    const response = await apiClient.get<{ data: ContactMessageDto[], totalCount: number, pageNumber: number, pageSize: number, totalPages: number, hasPrevious: boolean, hasNext: boolean, nextPage?: number, prevPage?: number }>(url);
    return response;
  },

  async getContactMessage(id: string): Promise<ContactMessageDto> {
    const response = await apiClient.get<ContactMessageDto>(`/Contact/${id}`);
    return response;
  },

  async updateContactMessage(id: string, data: UpdateContactMessageRequestDto): Promise<ContactMessageDto> {
    const response = await apiClient.put<ContactMessageDto>(`/Contact/${id}`, data);
    return response;
  },

  async deleteContactMessage(id: string): Promise<boolean> {
    const response = await apiClient.delete<boolean>(`/Contact/${id}`);
    return response;
  },

  async markContactMessageAsRead(id: string): Promise<boolean> {
    const response = await apiClient.post<boolean>(`/Contact/${id}/mark-read`);
    return response;
  },

  async markContactMessageAsReplied(id: string): Promise<boolean> {
    const response = await apiClient.post<boolean>(`/Contact/${id}/mark-replied`);
    return response;
  }
};

export default contactApi;