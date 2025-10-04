/**
 * Users API Module
 * Complete implementation matching backend Admin/users endpoints
 * Based on OpenAPI specification
 */

import { apiClient } from './client';
import type {
  UserManagementDto,
  UserManagementDtoListApiResponse
} from '../types/api';

export const usersApi = {
  // Get all users (Admin only) - matches /Admin/users
  async getUsers(): Promise<UserManagementDto[]> {
    const response = await apiClient.get<UserManagementDto[]>('/Admin/users');
    return response;
  },

  // Alias for getUsers to match the AdminUsersPage usage
  async getAllUsers(page?: number, pageSize?: number, searchTerm?: string): Promise<UserManagementDto[]> {
    // The backend doesn't support pagination or search for users endpoint
    // So we just return all users and handle filtering on frontend
    const response = await apiClient.get<UserManagementDto[]>('/Admin/users');
    return response;
  },

  // Create user (placeholder - not implemented in backend)
  async createUser(userData: any): Promise<UserManagementDto> {
    throw new Error('Create user functionality not implemented in backend');
  },

  // Delete user (placeholder - not implemented in backend)
  async deleteUser(userId: string): Promise<void> {
    throw new Error('Delete user functionality not implemented in backend');
  },

  // Toggle user lock (placeholder - not implemented in backend)
  async toggleUserLock(userId: string): Promise<void> {
    throw new Error('Toggle user lock functionality not implemented in backend');
  },

  // Update user role (placeholder - not implemented in backend)
  async updateUserRole(userId: string, role: string): Promise<void> {
    throw new Error('Update user role functionality not implemented in backend');
  },

  // Bulk delete users (placeholder - not implemented in backend)
  async bulkDeleteUsers(userIds: string[]): Promise<void> {
    throw new Error('Bulk delete users functionality not implemented in backend');
  },

  // Validate user data
  validateUserData(userData: any): string[] {
    const errors: string[] = [];
    
    if (!userData.email) {
      errors.push('Email is required');
    }
    
    if (!userData.fullName) {
      errors.push('Full name is required');
    }
    
    if (!userData.role) {
      errors.push('Role is required');
    }
    
    return errors;
  },

  // Generate random password
  generateRandomPassword(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
    let password = '';
    for (let i = 0; i < 12; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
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

export default usersApi;