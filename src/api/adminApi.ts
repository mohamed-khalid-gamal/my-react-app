/**
 * Admin API Module
 * Complete implementation matching backend Admin endpoints
 * Based on OpenAPI specification
 */

import { apiClient } from './client';
import type {
  AdminRequestResponseDto,
  AdminRequestApprovalDto,
  AdminRegisterRequestDto,
  UserManagementDto,
  UserDto,
  AdminRequestResponseDtoListApiResponse,
  BooleanApiResponse,
  UserDtoApiResponse,
  UserManagementDtoListApiResponse
} from '../types/api';

export const adminApi = {
  // Admin requests management
  async getAdminRequests(): Promise<AdminRequestResponseDto[]> {
    const response = await apiClient.get<AdminRequestResponseDto[]>('/Admin/requests');
    return response;
  },

  async processAdminRequest(requestId: string, approvalData: AdminRequestApprovalDto): Promise<boolean> {
    const response = await apiClient.post<boolean>(`/Admin/requests/${requestId}/process`, approvalData);
    return response;
  },

  // User management
  async getUsers(): Promise<UserManagementDto[]> {
    const response = await apiClient.get<UserManagementDto[]>('/Admin/users');
    return response;
  },

  async createUser(userData: AdminRegisterRequestDto): Promise<UserDto> {
    const response = await apiClient.post<UserDto>('/Admin/users', userData);
    return response;
  },

  async deleteUser(userId: string): Promise<boolean> {
    const response = await apiClient.delete<boolean>(`/Admin/users/${userId}`);
    return response;
  },

  // Utility methods for user management
  getLastLoginText(lastLoginAt?: string): string {
    if (!lastLoginAt) return 'Never';
    
    const date = new Date(lastLoginAt);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
  },

  formatBytes(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  },

  formatDate(dateString?: string): string {
    if (!dateString) return 'N/A';
    
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
};

export default adminApi;