/**
 * Security Utilities
 * Input sanitization, XSS prevention, and security best practices
 */

// XSS Prevention
export const sanitizeHtml = (input: string): string => {
  const div = document.createElement('div');
  div.textContent = input;
  return div.innerHTML;
};

export const sanitizeInput = (input: string): string => {
  return input
    .replace(/[<>]/g, '') // Remove angle brackets
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers
    .trim();
};

// CSRF Token Management
export const getCSRFToken = (): string | null => {
  const token = document.querySelector('meta[name="csrf-token"]');
  return token ? token.getAttribute('content') : null;
};

export const setCSRFToken = (token: string): void => {
  let meta = document.querySelector('meta[name="csrf-token"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('name', 'csrf-token');
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', token);
};

// Content Security Policy helpers
export const createCSPNonce = (): string => {
  const array = new Uint8Array(16);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
};

// Input validation
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
};

export const validateUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const validatePassword = (password: string): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  
  if (!/\d/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('Password must contain at least one special character');
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
};

// File validation
export const validateFileType = (file: File, allowedTypes: string[]): boolean => {
  return allowedTypes.includes(file.type);
};

export const validateFileSize = (file: File, maxSizeInMB: number): boolean => {
  const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
  return file.size <= maxSizeInBytes;
};

export const validateImageFile = (file: File): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
  const maxSizeInMB = 5;
  
  if (!validateFileType(file, allowedTypes)) {
    errors.push('File must be an image (JPEG, PNG, WebP, or GIF)');
  }
  
  if (!validateFileSize(file, maxSizeInMB)) {
    errors.push(`File size must be less than ${maxSizeInMB}MB`);
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
};

// Rate limiting
class RateLimiter {
  private requests: Map<string, number[]> = new Map();
  private windowMs: number;
  private maxRequests: number;

  constructor(windowMs: number = 60000, maxRequests: number = 100) {
    this.windowMs = windowMs;
    this.maxRequests = maxRequests;
  }

  isAllowed(identifier: string): boolean {
    const now = Date.now();
    const requests = this.requests.get(identifier) || [];
    
    // Remove old requests outside the window
    const validRequests = requests.filter(time => now - time < this.windowMs);
    
    if (validRequests.length >= this.maxRequests) {
      return false;
    }
    
    validRequests.push(now);
    this.requests.set(identifier, validRequests);
    return true;
  }

  getRemainingRequests(identifier: string): number {
    const now = Date.now();
    const requests = this.requests.get(identifier) || [];
    const validRequests = requests.filter(time => now - time < this.windowMs);
    return Math.max(0, this.maxRequests - validRequests.length);
  }
}

export const rateLimiter = new RateLimiter();

// Secure storage
export const secureStorage = {
  setItem: (key: string, value: string): void => {
    try {
      const encrypted = btoa(value); // Simple base64 encoding (use proper encryption in production)
      localStorage.setItem(key, encrypted);
    } catch (error) {
      console.error('Failed to store item securely:', error);
    }
  },

  getItem: (key: string): string | null => {
    try {
      const encrypted = localStorage.getItem(key);
      return encrypted ? atob(encrypted) : null;
    } catch (error) {
      console.error('Failed to retrieve item securely:', error);
      return null;
    }
  },

  removeItem: (key: string): void => {
    localStorage.removeItem(key);
  },

  clear: (): void => {
    localStorage.clear();
  }
};

// Headers security
export const getSecurityHeaders = (): Record<string, string> => {
  return {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'X-XSS-Protection': '1; mode=block',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
    'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://fonts.googleapis.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https://elzahygroupback.premiumasp.net;"
  };
};

// Environment security
export const isSecureContext = (): boolean => {
  return window.isSecureContext;
};

export const isHTTPS = (): boolean => {
  return window.location.protocol === 'https:';
};

// API security
export const createSecureRequest = (url: string, options: RequestInit = {}): RequestInit => {
  const csrfToken = getCSRFToken();
  
  return {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'X-Requested-With': 'XMLHttpRequest',
      ...(csrfToken && { 'X-CSRF-Token': csrfToken }),
      ...options.headers,
    },
    credentials: 'same-origin',
    mode: 'cors',
  };
};

// Error handling security
export const sanitizeError = (error: any): string => {
  // Don't expose sensitive error information in production
  if (typeof process !== 'undefined' && process.env.NODE_ENV === 'production') {
    return 'An error occurred. Please try again.';
  }
  
  return error?.message || 'An unexpected error occurred';
};

// Logging security
export const secureLog = (message: string, data?: any): void => {
  if (typeof process !== 'undefined' && process.env.NODE_ENV === 'development') {
    console.log(message, data);
  }
  
  // In production, send to secure logging service
  if (typeof process !== 'undefined' && process.env.NODE_ENV === 'production') {
    fetch('/api/logs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: sanitizeInput(message),
        data: data ? sanitizeInput(JSON.stringify(data)) : null,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        url: window.location.href,
      }),
    }).catch(() => {
      // Silently fail if logging service is unavailable
    });
  }
};

// Session security
export const createSecureSession = (): void => {
  // Set secure session attributes
  if (isHTTPS()) {
    document.cookie = 'secure; SameSite=Strict; Secure';
  }
};

// Input sanitization for forms
export const sanitizeFormData = (formData: FormData): FormData => {
  const sanitized = new FormData();
  
  for (const [key, value] of formData.entries()) {
    if (typeof value === 'string') {
      sanitized.append(key, sanitizeInput(value));
    } else {
      sanitized.append(key, value);
    }
  }
  
  return sanitized;
};

// Export all security utilities
export default {
  sanitizeHtml,
  sanitizeInput,
  getCSRFToken,
  setCSRFToken,
  createCSPNonce,
  validateEmail,
  validatePhone,
  validateUrl,
  validatePassword,
  validateFileType,
  validateFileSize,
  validateImageFile,
  rateLimiter,
  secureStorage,
  getSecurityHeaders,
  isSecureContext,
  isHTTPS,
  createSecureRequest,
  sanitizeError,
  secureLog,
  createSecureSession,
  sanitizeFormData
};
