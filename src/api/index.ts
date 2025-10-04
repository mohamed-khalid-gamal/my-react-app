/**
 * API Module Index
 * Exports all API modules for easy importing
 */

export { default as authApi } from './authApi';
export { default as adminApi } from './adminApi';
export { default as awardsApi } from './awardsApi';
export { default as projectsApi } from './projectsApi';
export { default as contactApi } from './contactApi';
export { default as usersApi } from './usersApi';
export { default as dashboardApi } from './dashboardApi';

// Re-export the API client
export { apiClient } from './client';

// Re-export types
export * from '../types/api';