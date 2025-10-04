/**
 * Authentication Context Provider
 */

import React, { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { authApi } from '../../api/authApi';
import type { UserDto, LoginRequestDto } from '../../types/api';
import { config } from '../../config/env';

interface AuthContextType {
  user: UserDto | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginRequestDto) => Promise<{ success: boolean; requiresTwoFactor?: boolean; tempToken?: string }>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  isAdmin: () => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<UserDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isAuthenticated = !!user;

  // Initialize auth state from localStorage
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const storedUser = localStorage.getItem(config.authKeys.user);
        const accessToken = localStorage.getItem(config.authKeys.accessToken);

        if (storedUser && accessToken) {
          const userData = JSON.parse(storedUser);
          setUser(userData);
          
          // Skip API verification for now to allow the UI to load
          // This will be verified on next authenticated request
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        clearAuthState();
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const clearAuthState = () => {
    setUser(null);
    localStorage.removeItem(config.authKeys.accessToken);
    localStorage.removeItem(config.authKeys.refreshToken);
    localStorage.removeItem(config.authKeys.user);
  };

  const login = async (credentials: LoginRequestDto): Promise<{ success: boolean; requiresTwoFactor?: boolean; tempToken?: string }> => {
    try {
      console.log('🔐 Attempting login with backend API...');
      console.log('📡 API URL:', config.apiBaseUrl);
      console.log('📋 Credentials:', { email: credentials.email, password: '***' });
      
      const response = await authApi.login(credentials);
      console.log('📦 Login response received:', response);
      
      // The apiClient returns data directly, not wrapped in {ok, data}
      if (response) {
        const { accessToken, refreshToken, user: userData, requiresTwoFactor, tempToken } = response;
        
        if (requiresTwoFactor) {
          console.log('🔐 Two-factor authentication required');
          return { success: false, requiresTwoFactor: true, tempToken };
        }

        // Check if we have valid tokens
        if (!accessToken || !refreshToken || !userData) {
          console.error('❌ Invalid response structure:', response);
          throw new Error('Invalid login response: missing required fields');
        }

        // Store tokens and user data
        localStorage.setItem(config.authKeys.accessToken, accessToken);
        localStorage.setItem(config.authKeys.refreshToken, refreshToken);
        localStorage.setItem(config.authKeys.user, JSON.stringify(userData));
        
        setUser(userData);
        console.log('✅ Backend authentication successful', { user: userData });
        return { success: true };
      } else {
        throw new Error('No response received from login API');
      }
    } catch (error) {
      console.error('❌ Backend authentication failed:', error);
      // Re-throw with more context
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Login failed: ' + String(error));
    }
  };

  const logout = async (): Promise<void> => {
    try {
      const refreshToken = localStorage.getItem(config.authKeys.refreshToken);
      if (refreshToken) {
        await authApi.logout(refreshToken);
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      clearAuthState();
    }
  };

  const refreshUser = async (): Promise<void> => {
    try {
      const userData = await authApi.getCurrentUser();
      if (userData) {
        setUser(userData);
        localStorage.setItem(config.authKeys.user, JSON.stringify(userData));
      } else {
        clearAuthState();
      }
    } catch (error) {
      console.error('Refresh user error:', error);
      clearAuthState();
    }
  };

  const isAdmin = (): boolean => {
    return user?.role === 'Admin';
  };

  // Listen for logout events from API client
  useEffect(() => {
    const handleLogout = () => {
      clearAuthState();
    };

    window.addEventListener('auth:logout', handleLogout);
    return () => window.removeEventListener('auth:logout', handleLogout);
  }, []);

  const value: AuthContextType = {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    refreshUser,
    isAdmin
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthProvider;
