/**
 * Projects API Module
 * Complete implementation matching backend Projects endpoints
 * Based on OpenAPI specification
 */

import { apiClient } from './client';
import type {
  ProjectDto,
  ProjectSummaryDto,
  ProjectImageDto,
  ProjectVideoDto,
  ProjectTranslationDto,
  ProjectTranslationUpsertDto,
  ProjectQueryParams,
  ProjectStatus,
  CreateProjectFormRequestDto,
  UpdateProjectFormRequestDto,
  ProjectDtoApiResponse,
  ProjectDtoPagedResponseApiResponse,
  ProjectSummaryDtoListApiResponse,
  ProjectSummaryDtoPagedResponseApiResponse,
  ProjectImageDtoApiResponse,
  ProjectVideoDtoApiResponse,
  ProjectTranslationDtoApiResponse,
  BooleanApiResponse,
  ObjectApiResponse
} from '../types/api';

export const projectsApi = {
  // Public endpoints
  async getProjects(params?: ProjectQueryParams): Promise<{ data: ProjectDto[], totalCount: number, pageNumber: number, pageSize: number, totalPages: number, hasPrevious: boolean, hasNext: boolean, nextPage?: number, prevPage?: number }> {
    const queryParams = new URLSearchParams();
    
    if (params?.Status !== undefined) {
      queryParams.append('Status', params.Status.toString());
    }
    if (params?.IsPublished !== undefined) {
      queryParams.append('IsPublished', params.IsPublished.toString());
    }
    if (params?.IsFeatured !== undefined) {
      queryParams.append('IsFeatured', params.IsFeatured.toString());
    }
    if (params?.PropertyType) {
      queryParams.append('PropertyType', params.PropertyType);
    }
    if (params?.Location) {
      queryParams.append('Location', params.Location);
    }
    if (params?.PriceMin !== undefined) {
      queryParams.append('PriceMin', params.PriceMin.toString());
    }
    if (params?.PriceMax !== undefined) {
      queryParams.append('PriceMax', params.PriceMax.toString());
    }
    if (params?.SearchTerm) {
      queryParams.append('SearchTerm', params.SearchTerm);
    }
    if (params?.Language) {
      queryParams.append('Language', params.Language);
    }
    if (params?.StartDateFrom) {
      queryParams.append('StartDateFrom', params.StartDateFrom);
    }
    if (params?.StartDateTo) {
      queryParams.append('StartDateTo', params.StartDateTo);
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
    const url = `/Projects${queryString ? `?${queryString}` : ''}`;
    
    const response = await apiClient.get<{ data: ProjectDto[], totalCount: number, pageNumber: number, pageSize: number, totalPages: number, hasPrevious: boolean, hasNext: boolean, nextPage?: number, prevPage?: number }>(url);
    return response;
  },

  async getProjectSummary(params?: ProjectQueryParams): Promise<{ data: ProjectSummaryDto[], totalCount: number, pageNumber: number, pageSize: number, totalPages: number, hasPrevious: boolean, hasNext: boolean, nextPage?: number, prevPage?: number }> {
    const queryParams = new URLSearchParams();
    
    if (params?.Status !== undefined) {
      queryParams.append('Status', params.Status.toString());
    }
    if (params?.IsPublished !== undefined) {
      queryParams.append('IsPublished', params.IsPublished.toString());
    }
    if (params?.IsFeatured !== undefined) {
      queryParams.append('IsFeatured', params.IsFeatured.toString());
    }
    if (params?.PropertyType) {
      queryParams.append('PropertyType', params.PropertyType);
    }
    if (params?.Location) {
      queryParams.append('Location', params.Location);
    }
    if (params?.PriceMin !== undefined) {
      queryParams.append('PriceMin', params.PriceMin.toString());
    }
    if (params?.PriceMax !== undefined) {
      queryParams.append('PriceMax', params.PriceMax.toString());
    }
    if (params?.SearchTerm) {
      queryParams.append('SearchTerm', params.SearchTerm);
    }
    if (params?.Language) {
      queryParams.append('Language', params.Language);
    }
    if (params?.StartDateFrom) {
      queryParams.append('StartDateFrom', params.StartDateFrom);
    }
    if (params?.StartDateTo) {
      queryParams.append('StartDateTo', params.StartDateTo);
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
    const url = `/Projects/summary${queryString ? `?${queryString}` : ''}`;
    
    const response = await apiClient.get<{ data: ProjectSummaryDto[], totalCount: number, pageNumber: number, pageSize: number, totalPages: number, hasPrevious: boolean, hasNext: boolean, nextPage?: number, prevPage?: number }>(url);
    return response;
  },

  // Alias for getProjectSummary to match admin page expectations
  async getProjectsSummary(params?: ProjectQueryParams): Promise<{ data: ProjectSummaryDto[], totalCount: number, pageNumber: number, pageSize: number, totalPages: number, hasPrevious: boolean, hasNext: boolean, nextPage?: number, prevPage?: number }> {
    return this.getProjectSummary(params);
  },

  async getFeaturedProjects(count: number = 6, language?: string): Promise<ProjectSummaryDto[]> {
    const queryParams = new URLSearchParams();
    queryParams.append('count', count.toString());
    if (language) {
      queryParams.append('language', language);
    }
    
    const queryString = queryParams.toString();
    const url = `/Projects/featured${queryString ? `?${queryString}` : ''}`;
    
    const response = await apiClient.get<ProjectSummaryDto[]>(url);
    return response;
  },

  async getProjectsByStatus(status: ProjectStatus, page: number = 1, pageSize: number = 12, language?: string): Promise<{ data: ProjectSummaryDto[], totalCount: number, pageNumber: number, pageSize: number, totalPages: number, hasPrevious: boolean, hasNext: boolean, nextPage?: number, prevPage?: number }> {
    const queryParams = new URLSearchParams();
    queryParams.append('page', page.toString());
    queryParams.append('pageSize', pageSize.toString());
    if (language) {
      queryParams.append('language', language);
    }
    
    const queryString = queryParams.toString();
    const url = `/Projects/by-status/${status}${queryString ? `?${queryString}` : ''}`;
    
    const response = await apiClient.get<{ data: ProjectSummaryDto[], totalCount: number, pageNumber: number, pageSize: number, totalPages: number, hasPrevious: boolean, hasNext: boolean, nextPage?: number, prevPage?: number }>(url);
    return response;
  },

  async searchProjects(searchTerm: string, page: number = 1, pageSize: number = 12, language?: string, status?: ProjectStatus): Promise<{ data: ProjectSummaryDto[], totalCount: number, pageNumber: number, pageSize: number, totalPages: number, hasPrevious: boolean, hasNext: boolean, nextPage?: number, prevPage?: number }> {
    const queryParams = new URLSearchParams();
    queryParams.append('searchTerm', searchTerm);
    queryParams.append('page', page.toString());
    queryParams.append('pageSize', pageSize.toString());
    if (language) {
      queryParams.append('language', language);
    }
    if (status !== undefined) {
      queryParams.append('status', status.toString());
    }
    
    const queryString = queryParams.toString();
    const url = `/Projects/search${queryString ? `?${queryString}` : ''}`;
    
    const response = await apiClient.get<{ data: ProjectSummaryDto[], totalCount: number, pageNumber: number, pageSize: number, totalPages: number, hasPrevious: boolean, hasNext: boolean, nextPage?: number, prevPage?: number }>(url);
    return response;
  },

  async getProjectsByPropertyType(propertyType: string, page: number = 1, pageSize: number = 12, language?: string): Promise<{ data: ProjectSummaryDto[], totalCount: number, pageNumber: number, pageSize: number, totalPages: number, hasPrevious: boolean, hasNext: boolean, nextPage?: number, prevPage?: number }> {
    const queryParams = new URLSearchParams();
    queryParams.append('page', page.toString());
    queryParams.append('pageSize', pageSize.toString());
    if (language) {
      queryParams.append('language', language);
    }
    
    const queryString = queryParams.toString();
    const url = `/Projects/by-property-type/${propertyType}${queryString ? `?${queryString}` : ''}`;
    
    const response = await apiClient.get<{ data: ProjectSummaryDto[], totalCount: number, pageNumber: number, pageSize: number, totalPages: number, hasPrevious: boolean, hasNext: boolean, nextPage?: number, prevPage?: number }>(url);
    return response;
  },

  async getProjectsByLocation(location: string, page: number = 1, pageSize: number = 12, language?: string): Promise<{ data: ProjectSummaryDto[], totalCount: number, pageNumber: number, pageSize: number, totalPages: number, hasPrevious: boolean, hasNext: boolean, nextPage?: number, prevPage?: number }> {
    const queryParams = new URLSearchParams();
    queryParams.append('page', page.toString());
    queryParams.append('pageSize', pageSize.toString());
    if (language) {
      queryParams.append('language', language);
    }
    
    const queryString = queryParams.toString();
    const url = `/Projects/by-location/${location}${queryString ? `?${queryString}` : ''}`;
    
    const response = await apiClient.get<{ data: ProjectSummaryDto[], totalCount: number, pageNumber: number, pageSize: number, totalPages: number, hasPrevious: boolean, hasNext: boolean, nextPage?: number, prevPage?: number }>(url);
    return response;
  },

  async getProject(id: string, language?: string): Promise<ProjectDto> {
    const queryParams = new URLSearchParams();
    if (language) {
      queryParams.append('language', language);
    }
    
    const queryString = queryParams.toString();
    const url = `/Projects/${id}${queryString ? `?${queryString}` : ''}`;
    
    const response = await apiClient.get<ProjectDto>(url);
    return response;
  },

  // Admin endpoints
  async createProject(data: CreateProjectFormRequestDto): Promise<ProjectDto> {
    // Use FormData for multipart/form-data as specified in the API
    const formData = new FormData();
    
    // Required fields
    formData.append('Name', data.name);
    formData.append('Description', data.description || '');
    formData.append('Status', data.status.toString());
    
    // Optional fields
    if (data.companyUrl) {
      formData.append('CompanyUrl', data.companyUrl);
    }
    if (data.googleMapsUrl) {
      formData.append('GoogleMapsUrl', data.googleMapsUrl);
    }
    if (data.location) {
      formData.append('Location', data.location);
    }
    if (data.propertyType) {
      formData.append('PropertyType', data.propertyType);
    }
    if (data.totalUnits !== undefined) {
      formData.append('TotalUnits', data.totalUnits.toString());
    }
    if (data.projectArea !== undefined) {
      formData.append('ProjectArea', data.projectArea.toString());
    }
    if (data.priceStart !== undefined) {
      formData.append('PriceStart', data.priceStart.toString());
    }
    if (data.priceEnd !== undefined) {
      formData.append('PriceEnd', data.priceEnd.toString());
    }
    if (data.priceCurrency) {
      formData.append('PriceCurrency', data.priceCurrency);
    }
    if (data.technologiesUsed) {
      formData.append('TechnologiesUsed', data.technologiesUsed);
    }
    if (data.projectUrl) {
      formData.append('ProjectUrl', data.projectUrl);
    }
    if (data.githubUrl) {
      formData.append('GitHubUrl', data.githubUrl);
    }
    if (data.startDate) {
      formData.append('StartDate', data.startDate);
    }
    if (data.endDate) {
      formData.append('EndDate', data.endDate);
    }
    if (data.client) {
      formData.append('Client', data.client);
    }
    if (data.budget !== undefined) {
      formData.append('Budget', data.budget.toString());
    }
    if (data.isPublished !== undefined) {
      formData.append('IsPublished', data.isPublished.toString());
    }
    if (data.isFeatured !== undefined) {
      formData.append('IsFeatured', data.isFeatured.toString());
    }
    if (data.sortOrder !== undefined) {
      formData.append('SortOrder', data.sortOrder.toString());
    }

    const response = await apiClient.post<ProjectDto>('/Projects', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response;
  },

  async updateProject(id: string, data: UpdateProjectFormRequestDto): Promise<ProjectDto> {
    // Use FormData for multipart/form-data as specified in the API
    const formData = new FormData();
    
    // Optional fields for update
    if (data.name) {
      formData.append('Name', data.name);
    }
    if (data.description) {
      formData.append('Description', data.description);
    }
    if (data.status !== undefined) {
      formData.append('Status', data.status.toString());
    }
    if (data.companyUrl) {
      formData.append('CompanyUrl', data.companyUrl);
    }
    if (data.googleMapsUrl) {
      formData.append('GoogleMapsUrl', data.googleMapsUrl);
    }
    if (data.location) {
      formData.append('Location', data.location);
    }
    if (data.propertyType) {
      formData.append('PropertyType', data.propertyType);
    }
    if (data.totalUnits !== undefined) {
      formData.append('TotalUnits', data.totalUnits.toString());
    }
    if (data.projectArea !== undefined) {
      formData.append('ProjectArea', data.projectArea.toString());
    }
    if (data.priceStart !== undefined) {
      formData.append('PriceStart', data.priceStart.toString());
    }
    if (data.priceEnd !== undefined) {
      formData.append('PriceEnd', data.priceEnd.toString());
    }
    if (data.priceCurrency) {
      formData.append('PriceCurrency', data.priceCurrency);
    }
    if (data.technologiesUsed) {
      formData.append('TechnologiesUsed', data.technologiesUsed);
    }
    if (data.projectUrl) {
      formData.append('ProjectUrl', data.projectUrl);
    }
    if (data.githubUrl) {
      formData.append('GitHubUrl', data.githubUrl);
    }
    if (data.startDate) {
      formData.append('StartDate', data.startDate);
    }
    if (data.endDate) {
      formData.append('EndDate', data.endDate);
    }
    if (data.client) {
      formData.append('Client', data.client);
    }
    if (data.budget !== undefined) {
      formData.append('Budget', data.budget.toString());
    }
    if (data.isPublished !== undefined) {
      formData.append('IsPublished', data.isPublished.toString());
    }
    if (data.isFeatured !== undefined) {
      formData.append('IsFeatured', data.isFeatured.toString());
    }
    if (data.sortOrder !== undefined) {
      formData.append('SortOrder', data.sortOrder.toString());
    }

    const response = await apiClient.put<ProjectDto>(`/Projects/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response;
  },

  async deleteProject(id: string): Promise<boolean> {
    const response = await apiClient.delete<boolean>(`/Projects/${id}`);
    return response;
  },

  async toggleFeatured(id: string): Promise<boolean> {
    const response = await apiClient.put<boolean>(`/Projects/${id}/toggle-featured`);
    return response;
  },

  // Image management
  getProjectImageUrl(imageId: string): string {
    const baseUrl = import.meta.env.VITE_API_BASE_URL || 'https://elzahygroupback.premiumasp.net/api';
    return `${baseUrl}/Projects/images/${imageId}`;
  },

  async deleteProjectImage(imageId: string): Promise<boolean> {
    const response = await apiClient.delete<boolean>(`/Projects/images/${imageId}`);
    return response;
  },

  async addProjectImages(projectId: string, images: File[], descriptions?: string[], isMainImage?: boolean): Promise<ProjectImageDto> {
    const formData = new FormData();
    
    images.forEach((image, index) => {
      formData.append('Images', image);
      if (descriptions && descriptions[index]) {
        formData.append('description', descriptions[index]);
      }
    });
    
    if (isMainImage !== undefined) {
      formData.append('isMainImage', isMainImage.toString());
    }

    const response = await apiClient.post<ProjectImageDto>(`/Projects/${projectId}/images`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response;
  },

  async setMainProjectImage(projectId: string, imageId: string): Promise<boolean> {
    const response = await apiClient.put<boolean>(`/Projects/${projectId}/images/${imageId}/set-main`);
    return response;
  },

  // Video management
  getProjectVideoUrl(videoId: string): string {
    const baseUrl = import.meta.env.VITE_API_BASE_URL || 'https://elzahygroupback.premiumasp.net/api';
    return `${baseUrl}/Projects/videos/${videoId}`;
  },

  async deleteProjectVideo(videoId: string): Promise<boolean> {
    const response = await apiClient.delete<boolean>(`/Projects/videos/${videoId}`);
    return response;
  },

  async addProjectVideos(projectId: string, videos: File[], descriptions?: string[], isMainVideo?: boolean): Promise<ProjectVideoDto> {
    const formData = new FormData();
    
    videos.forEach((video, index) => {
      formData.append('Videos', video);
      if (descriptions && descriptions[index]) {
        formData.append('description', descriptions[index]);
      }
    });
    
    if (isMainVideo !== undefined) {
      formData.append('isMainVideo', isMainVideo.toString());
    }

    const response = await apiClient.post<ProjectVideoDto>(`/Projects/${projectId}/videos`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response;
  },

  async setMainProjectVideo(projectId: string, videoId: string): Promise<boolean> {
    const response = await apiClient.put<boolean>(`/Projects/${projectId}/videos/${videoId}/set-main`);
    return response;
  },

  // Translation management
  async addProjectTranslation(projectId: string, translation: ProjectTranslationUpsertDto): Promise<ProjectTranslationDto> {
    const response = await apiClient.post<ProjectTranslationDto>(`/Projects/${projectId}/translations`, translation);
    return response;
  },

  async deleteProjectTranslation(projectId: string, language: string): Promise<boolean> {
    const response = await apiClient.delete<boolean>(`/Projects/${projectId}/translations/${language}`);
    return response;
  },

  // Analytics
  async getProjectAnalytics(): Promise<any> {
    const response = await apiClient.get<any>('/Projects/analytics/stats');
    return response;
  }
};

export default projectsApi;