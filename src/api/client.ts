/**
 * Axios HTTP Client with Authentication Interceptors
 * Enhanced to match Angular project patterns
 */

import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse, type AxiosError } from 'axios';
import { environment, config } from '../config/env';
import type { ApiResponse, TokenRefreshResponseDto } from '../types/api';

class ApiClient {
  private client: AxiosInstance;
  private isRefreshing = false;
  private refreshPromise: Promise<string> | null = null;
  private failedQueue: Array<{
    resolve: (token: string) => void;
    reject: (error: any) => void;
  }> = [];

  constructor() {
    // Force production API URL for now to test awards
    const apiBaseUrl = 'https://elzahygroupback.premiumasp.net/api';
    console.log('🔧 ApiClient initialized with baseURL:', apiBaseUrl);
    
    this.client = axios.create({
      baseURL: apiBaseUrl,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request logging for debugging
    this.client.interceptors.request.use(
      (config) => {
        if (environment.logLevel === 'debug') {
          console.log('🚀 API Request:', {
            method: config.method?.toUpperCase(),
            url: `${config.baseURL}${config.url}`,
            headers: config.headers
          });
        }
        return config;
      },
      (error) => {
        console.error('❌ Request Error:', error);
        return Promise.reject(error);
      }
    );

    // Add response logging for debugging
    this.client.interceptors.response.use(
      (response) => {
        if (environment.logLevel === 'debug') {
          console.log('✅ API Response:', {
            status: response.status,
            url: response.config.url,
            data: response.data
          });
        }
        return response;
      },
      (error) => {
        if (environment.logLevel === 'debug') {
          console.error('❌ API Error:', {
            status: error.response?.status,
            statusText: error.response?.statusText,
            url: error.config?.url,
            message: error.message,
            data: error.response?.data
          });
        }
        return Promise.reject(error);
      }
    );

    this.setupInterceptors();
  }

  private setupInterceptors() {
    // Request interceptor - Add auth token (this will run after the logging interceptor)
    this.client.interceptors.request.use(
      (config) => {
        // Skip auth if the request has the X-Skip-Auth header
        if (config.headers?.['X-Skip-Auth']) {
          // Remove the X-Skip-Auth header before sending to server
          delete config.headers['X-Skip-Auth'];
          return config;
        }

        // Add auth header if token exists and not an auth endpoint or public endpoint
        const token = this.getAccessToken();
        if (token && !this.isAuthEndpoint(config.url || '') && !this.isPublicEndpoint(config.url || '')) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor - Handle token refresh
    this.client.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };

        if (error.response?.status === 401 && !originalRequest._retry) {
          if (this.isRefreshing) {
            // If already refreshing, queue the request
            return new Promise((resolve, reject) => {
              this.failedQueue.push({ resolve, reject });
            }).then((token) => {
              if (originalRequest.headers) {
                originalRequest.headers.Authorization = `Bearer ${token}`;
              }
              return this.client(originalRequest);
            }).catch((err) => {
              return Promise.reject(err);
            });
          }

          originalRequest._retry = true;
          this.isRefreshing = true;

          try {
            const newToken = await this.refreshToken();
            this.processQueue(null, newToken);
            
            if (originalRequest.headers) {
              originalRequest.headers.Authorization = `Bearer ${newToken}`;
            }
            return this.client(originalRequest);
          } catch (refreshError) {
            this.processQueue(refreshError, null);
            this.logout();
            return Promise.reject(refreshError);
          } finally {
            this.isRefreshing = false;
          }
        }

        return Promise.reject(error);
      }
    );
  }

  private processQueue(error: any, token: string | null) {
    this.failedQueue.forEach(({ resolve, reject }) => {
      if (error) {
        reject(error);
      } else {
        resolve(token!);
      }
    });
    
    this.failedQueue = [];
  }

  private async refreshToken(): Promise<string> {
    if (this.refreshPromise) {
      return this.refreshPromise;
    }

    this.refreshPromise = this.performTokenRefresh();
    return this.refreshPromise;
  }

  private async performTokenRefresh(): Promise<string> {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    try {
      const response = await axios.post<ApiResponse<TokenRefreshResponseDto>>(
        `${config.apiBaseUrl}/auth/refresh-token`,
        { refreshToken }
      );

      if (response.data.ok && response.data.data) {
        const { accessToken, refreshToken } = response.data.data;
        if (accessToken && refreshToken) {
          this.setTokens(accessToken, refreshToken);
          return accessToken;
        }
      }
      throw new Error('Token refresh failed');
    } catch (error) {
      throw error;
    } finally {
      this.refreshPromise = null;
    }
  }

  private getAccessToken(): string | null {
    return localStorage.getItem(config.authKeys.accessToken);
  }

  private getRefreshToken(): string | null {
    return localStorage.getItem(config.authKeys.refreshToken);
  }

  private setTokens(accessToken: string, refreshToken: string) {
    localStorage.setItem(config.authKeys.accessToken, accessToken);
    localStorage.setItem(config.authKeys.refreshToken, refreshToken);
  }

  private logout() {
    localStorage.removeItem(config.authKeys.accessToken);
    localStorage.removeItem(config.authKeys.refreshToken);
    localStorage.removeItem(config.authKeys.user);
    // Redirect to login or dispatch logout event
    window.dispatchEvent(new CustomEvent('auth:logout'));
  }

  private isAuthEndpoint(url: string): boolean {
    const authEndpoints = [
      environment.endpoints.auth.login,
      environment.endpoints.auth.register,
      environment.endpoints.auth.refreshToken,
      environment.endpoints.auth.forgotPassword,
      environment.endpoints.auth.resetPassword
    ];

    return authEndpoints.some(endpoint => url.includes(endpoint));
  }

  private isPublicEndpoint(url: string): boolean {
    const publicEndpoints = [
      environment.endpoints.projects.base + '?', // Public projects endpoint with query params
      environment.endpoints.projects.base + '/', // Public project detail endpoint
      environment.endpoints.projects.featured, // Featured projects
      environment.endpoints.awards.base + '?', // Public awards endpoint
      // Removed contact base from public endpoints; only POST create should be public via postPublic
      environment.endpoints.health // Health check endpoint
    ];

    return publicEndpoints.some(endpoint => url.includes(endpoint));
  }

  // Public methods
  // HTTP Methods with enhanced error handling (matching Angular patterns)
  async get<T>(url: string, params?: any, config?: AxiosRequestConfig): Promise<T> {
    try {
      const httpParams = this.buildHttpParams(params);
      const response = await this.client.get<ApiResponse<T>>(url, { 
        ...config, 
        params: httpParams 
      });
      
      // Handle both wrapped and unwrapped responses
      if (response.data && typeof response.data === 'object' && 'ok' in response.data) {
        return this.handleSuccess<T>(response.data as ApiResponse<T>);
      } else {
        // Direct response without wrapper
        return response.data as T;
      }
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    try {
      if (environment.logLevel === 'debug') {
        console.log('🚀 POST Request Details:');
        console.log('- URL:', url);
        console.log('- Data type:', typeof data);
        console.log('- Data:', data);
        console.log('- Config:', config);
        if (data instanceof FormData) {
          console.log('🚀 FormData entries:');
          for (const [key, value] of data.entries()) {
            console.log(`  - ${key}:`, typeof value, value);
          }
        }
      }
      
      const response = await this.client.post<ApiResponse<T>>(url, data, config);
      
      // Handle both wrapped and unwrapped responses
      if (response.data && typeof response.data === 'object' && 'ok' in response.data) {
        return this.handleSuccess<T>(response.data as ApiResponse<T>);
      } else {
        // Direct response without wrapper
        return response.data as T;
      }
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.client.put<ApiResponse<T>>(url, data, config);
      
      // Handle both wrapped and unwrapped responses
      if (response.data && typeof response.data === 'object' && 'ok' in response.data) {
        return this.handleSuccess<T>(response.data as ApiResponse<T>);
      } else {
        // Direct response without wrapper
        return response.data as T;
      }
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async patch<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.client.patch<ApiResponse<T>>(url, data, config);
      
      // Handle both wrapped and unwrapped responses
      if (response.data && typeof response.data === 'object' && 'ok' in response.data) {
        return this.handleSuccess<T>(response.data as ApiResponse<T>);
      } else {
        // Direct response without wrapper
        return response.data as T;
      }
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.client.delete<ApiResponse<T>>(url, config);
      
      // Handle both wrapped and unwrapped responses
      if (response.data && typeof response.data === 'object' && 'ok' in response.data) {
        return this.handleSuccess<T>(response.data as ApiResponse<T>);
      } else {
        // Direct response without wrapper
        return response.data as T;
      }
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Public endpoints (no authentication required)
  async getPublic<T>(url: string, params?: any, config?: AxiosRequestConfig): Promise<T> {
    try {
      const httpParams = this.buildHttpParams(params);
      const response = await this.client.get<ApiResponse<T>>(url, { 
        ...config, 
        params: httpParams,
        headers: {
          ...config?.headers,
          'X-Skip-Auth': 'true'
        }
      });
      return this.handleSuccess<T>(response.data);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async postPublic<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.client.post<ApiResponse<T>>(url, data, {
        ...config,
        headers: {
          ...config?.headers,
          'X-Skip-Auth': 'true'
        }
      });
      return this.handleSuccess<T>(response.data);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Helper methods (matching Angular ApiService patterns)
  private handleSuccess<T>(response: ApiResponse<T> | any): T {
    if (environment.logLevel === 'debug') {
      console.log('🔍 ApiClient handleSuccess - Raw response:', response);
      console.log('🔍 Response type:', typeof response);
      console.log('🔍 Response keys:', Object.keys(response || {}));
    }

    // Handle standard ApiResponse format
    if (response && typeof response === 'object' && response.ok !== undefined) {
      if (response.ok && response.data !== undefined) {
        if (environment.logLevel === 'debug') {
          console.log('✅ Standard ApiResponse format detected');
        }
        return response.data as T;
      }
      console.error('❌ ApiResponse indicates failure:', response.error);
      throw new Error(response.error?.message || 'Request failed');
    }

    // Handle direct data response (API might return data directly without wrapper)
    if (response !== null && response !== undefined) {
      if (environment.logLevel === 'debug') {
        console.log('⚠️ Non-standard response format, returning as-is');
      }
      return response as T;
    }

    // Handle null/undefined response
    console.error('❌ Null/undefined response received');
    throw new Error('No data received from server');
  }

  private buildHttpParams(params?: any): Record<string, string> {
    const httpParams: Record<string, string> = {};

    if (params) {
      Object.keys(params).forEach(key => {
        const value = params[key];
        if (value !== null && value !== undefined) {
          httpParams[key] = value.toString();
        }
      });
    }

    return httpParams;
  }

  private handleError(error: any): Error {
    let errorMessage = 'An unexpected error occurred';
    let errorCode = 5000; // Default server error code
    let httpStatus = error.response?.status;

    // Only log errors that aren't expected (avoid spam for 400/401 on statistics endpoints)
    const isExpectedError = (
      (error.response?.status === 400 || error.response?.status === 401) && 
      error.config?.url?.includes('/statistics')
    );
    
    if (environment.logLevel === 'debug' && !isExpectedError) {
      console.error('🔍 ApiClient handleError - Full error object:', error);
      console.error('🔍 Error status:', error.response?.status);
      console.error('🔍 Error statusText:', error.response?.statusText);
      console.error('🔍 Error url:', error.config?.url);
      console.error('🔍 Error body:', error.response?.data);
    }

    // Check if this is a network error (no response from server)
    if (!error.response) {
      if (error.request) {
        // Request was made but no response received
        errorMessage = `Network Error: Unable to reach the server at ${environment.apiBaseUrl}. Please check:\n• Your internet connection\n• The backend server is running\n• CORS is properly configured`;
      } else {
        // Something happened in setting up the request
        errorMessage = `Request Setup Error: ${error.message}`;
      }
      console.error('ApiClient Network/Setup Error:', {
        message: errorMessage,
        error
      });
      return new Error(errorMessage);
    }

    // Extract error information from different response formats
    if (error.response?.data?.error) {
      // API response format: { error: { message: string, internalCode: number } }
      errorMessage = error.response.data.error.message || errorMessage;
      errorCode = error.response.data.error.internalCode || errorCode;
    } else if (error.response?.data?.message) {
      // Direct error format: { message: string }
      errorMessage = error.response.data.message;
    } else if (error.response?.data) {
      // Try to extract any message from the response data
      errorMessage = typeof error.response.data === 'string' 
        ? error.response.data 
        : JSON.stringify(error.response.data);
    } else if (error.message) {
      // Error object format
      errorMessage = error.message;
    }

    // Add HTTP status context for debugging
    if (httpStatus) {
      switch (httpStatus) {
        case 400:
          errorMessage = `Bad Request (400): ${errorMessage}`;
          break;
        case 401:
          errorMessage = `Unauthorized (401): ${errorMessage || 'Invalid credentials or session expired'}`;
          break;
        case 403:
          errorMessage = `Forbidden (403): ${errorMessage || 'Access denied'}`;
          break;
        case 404:
          errorMessage = `Not Found (404): ${errorMessage || 'API endpoint not found'}`;
          break;
        case 500:
          errorMessage = `Server Error (500): ${errorMessage || 'Internal server error'}`;
          break;
      }
    }

    // Handle specific error codes with user-friendly messages (matching Angular patterns)
    switch (errorCode) {
      case environment.errorCodes.AUTHENTICATION_FAILED:
        errorMessage = 'Invalid credentials. Please check your email and password.';
        break;
      case environment.errorCodes.AUTHORIZATION_FAILED:
        errorMessage = 'You do not have permission to perform this action.';
        break;
      case environment.errorCodes.RESOURCE_NOT_FOUND:
        errorMessage = 'The requested resource was not found.';
        break;
      case environment.errorCodes.DUPLICATE_RESOURCE:
        errorMessage = 'A resource with this information already exists.';
        break;
      case environment.errorCodes.TWO_FACTOR_REQUIRED:
        errorMessage = 'Two-factor authentication is required.';
        break;
      case environment.errorCodes.INVALID_TWO_FACTOR_CODE:
        errorMessage = 'Invalid two-factor authentication code.';
        break;
      case environment.errorCodes.EMAIL_NOT_CONFIRMED:
        errorMessage = 'Please confirm your email address before continuing.';
        break;
      case environment.errorCodes.TOKEN_EXPIRED:
        errorMessage = 'Your session has expired. Please log in again.';
        break;
      case environment.errorCodes.INVALID_TOKEN:
        errorMessage = 'Invalid authentication token. Please log in again.';
        break;
      default:
        // Keep the original error message for unknown codes
        break;
    }

    console.error('ApiClient Error:', {
      originalError: error,
      httpStatus,
      processedMessage: errorMessage,
      errorCode,
      apiBaseUrl: environment.apiBaseUrl,
      endpoint: error.config?.url
    });

    return new Error(errorMessage);
  }

  // File upload method
  async upload<T>(url: string, formData: FormData, config?: AxiosRequestConfig): Promise<AxiosResponse<ApiResponse<T>>> {
    return this.client.post(url, formData, {
      ...config,
      headers: {
        ...config?.headers,
        'Content-Type': 'multipart/form-data',
      },
    });
  }

  // Raw axios instance for special cases
  get rawClient(): AxiosInstance {
    return this.client;
  }
}

// Create and export singleton instance
export const apiClient = new ApiClient();
export default apiClient;
