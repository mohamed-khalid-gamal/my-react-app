/**
 * Auth API Module
 * Complete implementation matching backend Auth endpoints
 * Based on OpenAPI specification
 */

import { apiClient } from './client';
import type {
  LoginRequestDto,
  RegisterRequestDto,
  RefreshTokenRequestDto,
  AuthResponseDto,
  TokenRefreshResponseDto,
  UserDto,
  UpdateUserRequestDto,
  ChangePasswordRequestDto,
  ForgotPasswordRequestDto,
  ResetPasswordRequestDto,
  TempTokenVerifyRequestDto,
  RecoveryCodeVerifyRequestDto,
  Setup2FAResponseDto,
  Enable2FARequestDto,
  Enable2FAResponseDto,
  RecoveryCodesResponseDto,
  AdminRequestDto,
  AdminRequestResponseDto,
  AuthResponseDtoApiResponse,
  TokenRefreshResponseDtoApiResponse,
  UserDtoApiResponse,
  Setup2FAResponseDtoApiResponse,
  Enable2FAResponseDtoApiResponse,
  RecoveryCodesResponseDtoApiResponse,
  AdminRequestResponseDtoApiResponse,
  BooleanApiResponse
} from '../types/api';

export const authApi = {
  // Authentication endpoints
  async login(credentials: LoginRequestDto): Promise<AuthResponseDto> {
    const response = await apiClient.post<AuthResponseDto>('/Auth/login', credentials);
    return response;
  },

  async register(userData: RegisterRequestDto): Promise<AuthResponseDto> {
    const response = await apiClient.post<AuthResponseDto>('/Auth/register', userData);
    return response;
  },

  async logout(refreshToken: string): Promise<void> {
    await apiClient.post('/Auth/logout', { refreshToken });
  },

  async refreshToken(refreshToken: string): Promise<TokenRefreshResponseDto> {
    const response = await apiClient.post<TokenRefreshResponseDto>('/Auth/refresh-token', { refreshToken });
    return response;
  },

  async getCurrentUser(): Promise<UserDto> {
    const response = await apiClient.get<UserDto>('/Auth/me');
    return response;
  },

  async updateProfile(userData: UpdateUserRequestDto): Promise<UserDto> {
    const response = await apiClient.put<UserDto>('/Auth/me', userData);
    return response;
  },

  async changePassword(passwordData: ChangePasswordRequestDto): Promise<boolean> {
    const response = await apiClient.post<boolean>('/Auth/change-password', passwordData);
    return response;
  },

  async forgotPassword(email: string): Promise<boolean> {
    const response = await apiClient.post<boolean>('/Auth/forgot-password', { email });
    return response;
  },

  async resetPassword(token: string, newPassword: string): Promise<boolean> {
    const response = await apiClient.post<boolean>('/Auth/reset-password', { token, newPassword });
    return response;
  },

  async confirmEmail(token: string): Promise<boolean> {
    const response = await apiClient.get<boolean>(`/Auth/confirm-email?token=${token}`);
    return response;
  },

  // 2FA endpoints
  async setup2FA(): Promise<Setup2FAResponseDto> {
    const response = await apiClient.post<Setup2FAResponseDto>('/Auth/2fa/setup');
    return response;
  },

  async enable2FA(code: string): Promise<Enable2FAResponseDto> {
    const response = await apiClient.post<Enable2FAResponseDto>('/Auth/2fa/enable', { code });
    return response;
  },

  async disable2FA(): Promise<boolean> {
    const response = await apiClient.post<boolean>('/Auth/2fa/disable');
    return response;
  },

  async verify2FA(tempToken: string, code: string): Promise<AuthResponseDto> {
    const response = await apiClient.post<AuthResponseDto>('/Auth/2fa/verify', { tempToken, code });
    return response;
  },

  async verifyRecoveryCode(tempToken: string, recoveryCode: string): Promise<AuthResponseDto> {
    const response = await apiClient.post<AuthResponseDto>('/Auth/2fa/verify-recovery', { tempToken, recoveryCode });
    return response;
  },

  async getRecoveryCodes(): Promise<RecoveryCodesResponseDto> {
    const response = await apiClient.post<RecoveryCodesResponseDto>('/Auth/2fa/recovery-codes');
    return response;
  },

  // Admin request endpoint
  async requestAdminRole(requestData: AdminRequestDto): Promise<AdminRequestResponseDto> {
    const response = await apiClient.post<AdminRequestResponseDto>('/Auth/request-admin', requestData);
    return response;
  }
};

export default authApi;