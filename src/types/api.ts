/**
 * API Types - Mirrored from .NET backend DTOs
 * Generated from OpenAPI schema
 */

// Base API Response (matches backend ApiResponse<T>)
export interface ApiResponse<T> {
  ok: boolean;
  data?: T;
  error?: ErrorDetails;
}

export interface ErrorDetails {
  message?: string;
  internalCode?: number;
  details?: string;
  traceId?: string;
}

export interface PagedResponse<T> {
  data?: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  hasPrevious: boolean;
  hasNext: boolean;
  nextPage?: number;
  prevPage?: number;
}

// Auth Types
export interface LoginRequestDto {
  email: string;
  password: string;
  twoFactorCode?: string;
}

export interface RegisterRequestDto {
  email: string;
  password: string;
  name: string;
  terms: boolean;
  requestAdminRole?: boolean;
}

export interface RefreshTokenRequestDto {
  refreshToken: string;
}

export interface AuthResponseDto {
  accessToken?: string;
  refreshToken?: string;
  user?: UserDto;
  requiresTwoFactor: boolean;
  tempToken?: string;
  expiresIn: number;
}

export interface TokenRefreshResponseDto {
  accessToken?: string;
  refreshToken?: string;
  expiresIn: number;
}

export interface UserDto {
  id?: string;
  createdAt?: string;
  updatedAt?: string;
  email?: string;
  name?: string;
  language?: string;
  role?: string;
  twoFactorEnabled: boolean;
  emailConfirmed: boolean;
}

export interface UserManagementDto {
  id?: string;
  createdAt?: string;
  updatedAt?: string;
  email?: string;
  name?: string;
  language?: string;
  role?: string;
  twoFactorEnabled: boolean;
  emailConfirmed: boolean;
  failedLoginAttempts: number;
  lockoutEnd?: string;
  hasPendingAdminRequest: boolean;
}

export interface UpdateUserRequestDto {
  name?: string;
  language?: string;
}

export interface ChangePasswordRequestDto {
  currentPassword: string;
  newPassword: string;
}

export interface ForgotPasswordRequestDto {
  email: string;
}

export interface ResetPasswordRequestDto {
  token: string;
  newPassword: string;
}

// 2FA Types
export interface TempTokenVerifyRequestDto {
  tempToken: string;
  code: string;
}

export interface RecoveryCodeVerifyRequestDto {
  tempToken: string;
  recoveryCode: string;
}

export interface Setup2FAResponseDto {
  secretKey?: string;
  qrCodeImage?: string;
  manualEntryKey?: string;
}

export interface Enable2FARequestDto {
  code: string;
}

export interface Enable2FAResponseDto {
  success: boolean;
  recoveryCodes?: string[];
  message?: string;
}

export interface RecoveryCodesResponseDto {
  recoveryCodes?: string[];
  count: number;
  generatedAt: string;
}

// Admin Types
export interface AdminRequestDto {
  reason: string;
  additionalInfo?: string;
}

export interface AdminRequestResponseDto {
  id?: string;
  userId?: string;
  userName?: string;
  userEmail?: string;
  reason?: string;
  additionalInfo?: string;
  isApproved: boolean;
  isProcessed: boolean;
  adminNotes?: string;
  processedByAdminName?: string;
  processedAt?: string;
  createdAt?: string;
}

export interface AdminRequestApprovalDto {
  approved: boolean;
  adminNotes?: string;
}

export interface AdminRegisterRequestDto {
  email: string;
  password: string;
  name: string;
  role: string;
}

// Project Types
export enum ProjectStatus {
  Current = 0,
  Future = 1,
  Past = 2
}

export enum TextDirection {
  LeftToRight = 0,
  RightToLeft = 1
}

export interface ProjectDto {
  id?: string;
  createdAt?: string;
  updatedAt?: string;
  name?: string;
  description?: string;
  images?: ProjectImageDto[];
  mainImage?: ProjectImageDto;
  videos?: ProjectVideoDto[];
  mainVideo?: ProjectVideoDto;
  status?: string;
  companyUrl?: string;
  googleMapsUrl?: string;
  location?: string;
  propertyType?: string;
  totalUnits?: number;
  projectArea?: number;
  priceStart?: number;
  priceEnd?: number;
  priceCurrency?: string;
  priceRange?: string;
  technologiesUsed?: string;
  projectUrl?: string;
  gitHubUrl?: string;
  startDate?: string;
  endDate?: string;
  client?: string;
  budget?: number;
  isPublished: boolean;
  isFeatured: boolean;
  sortOrder: number;
  createdByName?: string;
  translations?: ProjectTranslationDto[];
}

export interface ProjectSummaryDto {
  id?: string;
  name?: string;
  status?: string;
  location?: string;
  propertyType?: string;
  priceRange?: string;
  mainImage?: ProjectImageDto;
  isFeatured: boolean;
  translations?: ProjectTranslationDto[];
}

export interface ProjectImageDto {
  id?: string;
  createdAt?: string;
  updatedAt?: string;
  imageUrl?: string;
  contentType?: string;
  fileName?: string;
  fileSize: number;
  description?: string;
  isMainImage: boolean;
  sortOrder: number;
  projectId?: string;
  createdByName?: string;
}

export interface ProjectVideoDto {
  id?: string;
  createdAt?: string;
  updatedAt?: string;
  videoUrl?: string;
  contentType?: string;
  fileName?: string;
  fileSize: number;
  description?: string;
  isMainVideo: boolean;
  sortOrder: number;
  projectId?: string;
  createdByName?: string;
}

export interface ProjectTranslationDto {
  language?: string;
  direction?: string;
  title?: string;
  description?: string;
}

export interface ProjectTranslationUpsertDto {
  language: string;
  direction: TextDirection;
  title: string;
  description: string;
}

// Contact Types
export interface ContactMessageDto {
  id?: string;
  createdAt?: string;
  fullName?: string;
  emailAddress?: string;
  subject?: string;
  message?: string;
  isRead: boolean;
  isReplied: boolean;
  readAt?: string;
  repliedAt?: string;
  phoneNumber?: string;
  company?: string;
  adminNotes?: string;
}

export interface CreateContactMessageRequestDto {
  fullName: string;
  emailAddress: string;
  subject: string;
  message: string;
  phoneNumber?: string;
  company?: string;
}

export interface UpdateContactMessageRequestDto {
  isRead?: boolean;
  isReplied?: boolean;
  adminNotes?: string;
}

// Award Types
export interface AwardDto {
  id?: string;
  createdAt?: string;
  updatedAt?: string;
  name?: string;
  givenBy?: string;
  dateReceived: string;
  description?: string;
  certificateUrl?: string;
  imageData?: string;
  imageContentType?: string;
  imageFileName?: string;
  isPublished: boolean;
  sortOrder: number;
  createdByName?: string;
}

export interface CreateAwardFormRequestDto {
  name: string;
  givenBy: string;
  dateReceived: string;
  description?: string;
  certificateUrl?: string;
  image?: File;
  isPublished?: boolean;
  sortOrder?: number;
}

export interface UpdateAwardFormRequestDto {
  name?: string;
  givenBy?: string;
  dateReceived?: string;
  description?: string;
  certificateUrl?: string;
  image?: File;
  removeImage?: boolean;
  isPublished?: boolean;
  sortOrder?: number;
}

export interface CreateProjectFormRequestDto {
  name: string;
  description?: string;
  status: ProjectStatus;
  companyUrl?: string;
  googleMapsUrl?: string;
  location?: string;
  propertyType?: string;
  totalUnits?: number;
  projectArea?: number;
  priceStart?: number;
  priceEnd?: number;
  priceCurrency?: string;
  technologiesUsed?: string;
  projectUrl?: string;
  githubUrl?: string;
  startDate?: string;
  endDate?: string;
  client?: string;
  budget?: number;
  isPublished: boolean;
  sortOrder: number;
  isFeatured: boolean;
}

export interface UpdateProjectFormRequestDto {
  name?: string;
  description?: string;
  status?: ProjectStatus;
  companyUrl?: string;
  googleMapsUrl?: string;
  location?: string;
  propertyType?: string;
  totalUnits?: number;
  projectArea?: number;
  priceStart?: number;
  priceEnd?: number;
  priceCurrency?: string;
  technologiesUsed?: string;
  projectUrl?: string;
  githubUrl?: string;
  startDate?: string;
  endDate?: string;
  client?: string;
  budget?: number;
  isPublished?: boolean;
  sortOrder?: number;
  isFeatured?: boolean;
}

// Query Parameters Types
export interface ProjectQueryParams {
  Status?: ProjectStatus;
  IsPublished?: boolean;
  IsFeatured?: boolean;
  PropertyType?: string;
  Location?: string;
  PriceMin?: number;
  PriceMax?: number;
  SearchTerm?: string;
  Language?: string;
  StartDateFrom?: string;
  StartDateTo?: string;
  SortBy?: string;
  SortDescending?: boolean;
  Page?: number;
  PageSize?: number;
}

export interface ContactQueryParams {
  FromDate?: string;
  ToDate?: string;
  IsRead?: boolean;
  IsReplied?: boolean;
  SortBy?: string;
  SortDescending?: boolean;
  Page?: number;
  PageSize?: number;
}

export interface AwardQueryParams {
  isPublished?: boolean;
}

// Response wrapper types
export type BooleanApiResponse = ApiResponse<boolean>;
export type UserDtoApiResponse = ApiResponse<UserDto>;
export type AuthResponseDtoApiResponse = ApiResponse<AuthResponseDto>;
export type TokenRefreshResponseDtoApiResponse = ApiResponse<TokenRefreshResponseDto>;
export type Setup2FAResponseDtoApiResponse = ApiResponse<Setup2FAResponseDto>;
export type Enable2FAResponseDtoApiResponse = ApiResponse<Enable2FAResponseDto>;
export type RecoveryCodesResponseDtoApiResponse = ApiResponse<RecoveryCodesResponseDto>;
export type AdminRequestResponseDtoApiResponse = ApiResponse<AdminRequestResponseDto>;
export type AdminRequestResponseDtoListApiResponse = ApiResponse<AdminRequestResponseDto[]>;
export type UserManagementDtoListApiResponse = ApiResponse<UserManagementDto[]>;
export type AwardDtoApiResponse = ApiResponse<AwardDto>;
export type AwardDtoListApiResponse = ApiResponse<AwardDto[]>;
export type ProjectDtoApiResponse = ApiResponse<ProjectDto>;
export type ProjectDtoPagedResponseApiResponse = ApiResponse<PagedResponse<ProjectDto>>;
export type ProjectSummaryDtoListApiResponse = ApiResponse<ProjectSummaryDto[]>;
export type ProjectSummaryDtoPagedResponseApiResponse = ApiResponse<PagedResponse<ProjectSummaryDto>>;
export type ProjectImageDtoApiResponse = ApiResponse<ProjectImageDto>;
export type ProjectVideoDtoApiResponse = ApiResponse<ProjectVideoDto>;
export type ProjectTranslationDtoApiResponse = ApiResponse<ProjectTranslationDto>;
export type ContactMessageDtoApiResponse = ApiResponse<ContactMessageDto>;
export type ContactMessageDtoPagedResponseApiResponse = ApiResponse<PagedResponse<ContactMessageDto>>;
export type ObjectApiResponse = ApiResponse<any>;