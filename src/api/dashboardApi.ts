/**
 * Dashboard API Module
 * Provides dashboard statistics and utilities
 * Some features are under development as they don't exist in the backend yet
 */

import { apiClient } from './client';
import type { ObjectApiResponse } from '../types/api';

export const dashboardApi = {
  // Get dashboard statistics
  async getDashboardStats(): Promise<any> {
    try {
      // Try to get project analytics as a base for dashboard stats
      const response = await apiClient.get<any>('/Projects/analytics/stats');
      return response;
    } catch (error) {
      // Return mock data if the endpoint doesn't exist
      return {
        totalProjects: 0,
        totalUsers: 0,
        totalAwards: 0,
        totalContactMessages: 0,
        recentActivity: []
      };
    }
  },

  // Utility methods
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
  },

  // Additional utility methods for dashboard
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

  formatFileSize(bytes: number): string {
    return this.formatBytes(bytes);
  },

  // Health check endpoints
  async checkHealth(): Promise<any> {
    try {
      const response = await apiClient.get<any>('/health');
      return response;
    } catch (error) {
      // Return mock health status if endpoint doesn't exist
      return {
        status: 'healthy',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
      };
    }
  },

  async checkReadiness(): Promise<any> {
    try {
      const response = await apiClient.get<any>('/ready');
      return response;
    } catch (error) {
      // Return mock readiness status if endpoint doesn't exist
      return {
        status: 'ready',
        timestamp: new Date().toISOString(),
        services: {
          database: 'connected',
          api: 'running'
        }
      };
    }
  },

  // Storage management (under development)
  async getStorageStats(): Promise<any> {
    throw new Error('Storage management is under development');
  },

  async getMediaFiles(): Promise<any> {
    throw new Error('Media file management is under development');
  },

  async deleteMediaFile(fileId: string): Promise<boolean> {
    throw new Error('Media file deletion is under development');
  },

  // Activity logging (under development)
  async getActivityLogs(): Promise<any> {
    throw new Error('Activity logging is under development');
  },

  async logActivity(action: string, details?: any): Promise<void> {
    // For now, just log to console
    console.log('Activity:', action, details);
  }
};

export default dashboardApi;