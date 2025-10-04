/**
 * Environment Configuration
 * Comprehensive configuration matching Angular project patterns
 */

export interface Environment {
  production: boolean;
  apiBaseUrl: string;
  enableDevTools: boolean;
  logLevel: 'debug' | 'info' | 'warn' | 'error';
  
  // API Endpoints
  endpoints: {
    auth: {
      register: string;
      login: string;
      logout: string;
      refreshToken: string;
      me: string;
      updateProfile: string;
      forgotPassword: string;
      resetPassword: string;
      confirmEmail: string;
      twoFactor: {
        setup: string;
        enable: string;
        disable: string;
        verify: string;
        verifyRecovery: string;
        recoveryCodes: string;
      };
    };
    projects: {
      base: string;
      byStatus: string;
      summary: string;
      featured: string;
    };
    awards: {
      base: string;
    };
    contact: {
      base: string;
      markRead: string;
      markReplied: string;
    };
    health: string;
  };
  
  // Authentication Settings
  auth: {
    tokenStorageKey: string;
    refreshTokenStorageKey: string;
    userStorageKey: string;
    tokenRefreshThreshold: number;
    maxRetryAttempts: number;
  };
  
  // Application Settings
  app: {
    name: string;
    version: string;
    supportEmail: string;
    defaultLanguage: string;
    itemsPerPage: number;
    maxFileSize: number;
    allowedImageTypes: string[];
    allowedDocumentTypes: string[];
  };
  
  // Feature Flags
  features: {
    enableRegistration: boolean;
    enableTwoFactor: boolean;
    enableContactForm: boolean;
    enableProjectSubmission: boolean;
    enableDarkMode: boolean;
    enableNotifications: boolean;
    enableAnalytics: boolean;
  };
  
  // External Services
  external: {
    swaggerUrl: string;
    healthCheckUrl: string;
  };
  
  // UI Configuration
  ui: {
    defaultTheme: string;
    animationDuration: number;
    toastDuration: number;
    loadingDebounce: number;
    pagination: {
      defaultPageSize: number;
      pageSizeOptions: number[];
    };
  };
  
  // Validation Rules
  validation: {
    password: {
      minLength: number;
      requireUppercase: boolean;
      requireLowercase: boolean;
      requireNumbers: boolean;
      requireSpecialChars: boolean;
    };
    project: {
      nameMaxLength: number;
      descriptionMaxLength: number;
    };
    award: {
      nameMaxLength: number;
      givenByMaxLength: number;
    };
    contact: {
      fullNameMaxLength: number;
      emailMaxLength: number;
      subjectMaxLength: number;
      messageMaxLength: number;
    };
    user: {
      nameMaxLength: number;
    };
  };
  
  // Error Codes
  errorCodes: {
    VALIDATION_ERROR: number;
    AUTHENTICATION_FAILED: number;
    AUTHORIZATION_FAILED: number;
    RESOURCE_NOT_FOUND: number;
    DUPLICATE_RESOURCE: number;
    TWO_FACTOR_REQUIRED: number;
    INVALID_TWO_FACTOR_CODE: number;
    EMAIL_NOT_CONFIRMED: number;
    TOKEN_EXPIRED: number;
    INVALID_TOKEN: number;
  };
}

const createEnvironment = (production: boolean): Environment => ({
  production,
  apiBaseUrl: production 
    ? (import.meta.env.VITE_API_BASE_URL || 'https://elzahygroupback.premiumasp.net/api')
    : (import.meta.env.VITE_API_BASE_URL || '/api'), // Use proxy in development
  enableDevTools: !production,
  logLevel: production ? 'error' : 'debug',

    // API Endpoints
    endpoints: {
    auth: {
      register: '/auth/register',
      login: '/auth/login',
      logout: '/auth/logout',
      refreshToken: '/auth/refresh-token',
      me: '/auth/me',
      updateProfile: '/auth/me',
      forgotPassword: '/auth/forgot-password',
      resetPassword: '/auth/reset-password',
      confirmEmail: '/auth/confirm-email',
      twoFactor: {
        setup: '/auth/2fa/setup',
        enable: '/auth/2fa/enable',
        disable: '/auth/2fa/disable',
        verify: '/auth/2fa/verify',
        verifyRecovery: '/auth/2fa/verify-recovery',
        recoveryCodes: '/auth/2fa/recovery-codes'
      }
    },
    projects: {
      base: '/Projects',
      byStatus: '/Projects/by-status',
      summary: '/Projects/summary',
      featured: '/Projects/featured'
    },
    awards: {
      base: '/Awards'
    },
    contact: {
      base: '/Contact',
      markRead: '/Contact/{id}/mark-read',
      markReplied: '/Contact/{id}/mark-replied'
    },
    health: '/health'
  },

  // Authentication Settings
  auth: {
    tokenStorageKey: 'accessToken',
    refreshTokenStorageKey: 'refreshToken',
    userStorageKey: 'user',
    tokenRefreshThreshold: 5 * 60 * 1000, // 5 minutes before expiry
    maxRetryAttempts: 3
  },

  // Application Settings
  app: {
    name: 'ELZAHY GROUP',
    version: '1.0.0',
    supportEmail: 'support@elzahy.com',
    defaultLanguage: 'en',
    itemsPerPage: 10,
    maxFileSize: 5 * 1024 * 1024, // 5MB
    allowedImageTypes: ['image/jpeg', 'image/png', 'image/webp'],
    allowedDocumentTypes: ['application/pdf']
  },

  // Feature Flags
  features: {
    enableRegistration: !production, // Disabled in production
    enableTwoFactor: true,
    enableContactForm: true,
    enableProjectSubmission: false,
    enableDarkMode: true,
    enableNotifications: true,
    enableAnalytics: production
  },

  // External Services
  external: {
    swaggerUrl: production ? '' : 'https://localhost:7194/',
    healthCheckUrl: production 
      ? 'https://elzahygroupback.premiumasp.net/health'
      : 'https://localhost:7194/health'
  },

  // UI Configuration
  ui: {
    defaultTheme: 'light',
    animationDuration: 300,
    toastDuration: 5000,
    loadingDebounce: 500,
    pagination: {
      defaultPageSize: 10,
      pageSizeOptions: [5, 10, 25, 50]
    }
  },

  // Validation Rules (matching API requirements)
  validation: {
    password: {
      minLength: 6,
      requireUppercase: true,
      requireLowercase: true,
      requireNumbers: true,
      requireSpecialChars: true
    },
    project: {
      nameMaxLength: 200,
      descriptionMaxLength: 2000
    },
    award: {
      nameMaxLength: 200,
      givenByMaxLength: 200
    },
    contact: {
      fullNameMaxLength: 100,
      emailMaxLength: 255,
      subjectMaxLength: 200,
      messageMaxLength: 5000
    },
    user: {
      nameMaxLength: 100
    }
  },

  // Error Codes (matching API error codes)
  errorCodes: {
    VALIDATION_ERROR: 1001,
    AUTHENTICATION_FAILED: 1002,
    AUTHORIZATION_FAILED: 1003,
    RESOURCE_NOT_FOUND: 1004,
    DUPLICATE_RESOURCE: 1005,
    TWO_FACTOR_REQUIRED: 1006,
    INVALID_TWO_FACTOR_CODE: 1007,
    EMAIL_NOT_CONFIRMED: 1008,
    TOKEN_EXPIRED: 1009,
    INVALID_TOKEN: 1010
  }
});

export const environment = createEnvironment(import.meta.env.PROD);

// Legacy config for backward compatibility
export const config = {
  apiBaseUrl: environment.apiBaseUrl,
  mediaBaseUrl: import.meta.env.VITE_MEDIA_BASE_URL || (environment.production ? 'https://elzahygroupback.premiumasp.net/uploads' : '/uploads'),
  
  // Auth token keys (matching backend format)
  authKeys: {
    accessToken: environment.auth.tokenStorageKey,
    refreshToken: environment.auth.refreshTokenStorageKey,
    user: environment.auth.userStorageKey
  },
  
  // Default pagination
  defaultPageSize: environment.ui.pagination.defaultPageSize,
  
  // File upload limits
  maxFileSize: environment.app.maxFileSize,
  allowedImageTypes: environment.app.allowedImageTypes,
  allowedVideoTypes: ['video/mp4', 'video/webm', 'video/ogg'],
  
  // Default Admin Credentials (from backend seeding)
  defaultAdmin: {
    email: 'mohamed.khalid.gamal@gmail.com',
    password: 'Admin12345'
  },
  
  // App Configuration
  appName: environment.app.name,
  appVersion: environment.app.version,
  isDevelopment: !environment.production,
  isProduction: environment.production
} as const;

export default environment;
