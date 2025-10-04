/**
 * Activity Logger Service
 * Tracks user actions and system events for troubleshooting
 */

import { ActivityLog, ActivityType, ActivityCategory } from '../types/activityLog';

class ActivityLoggerService {
  private logs: ActivityLog[] = [];
  private maxLogs = 1000; // Keep last 1000 logs in memory

  /**
   * Log an activity
   */
  log(params: {
    type: ActivityType;
    category: ActivityCategory;
    action: string;
    description: string;
    metadata?: Record<string, any>;
    error?: {
      message: string;
      stack?: string;
      code?: string;
    };
    duration?: number;
  }): void {
    const user = this.getCurrentUser();
    
    const log: ActivityLog = {
      id: this.generateId(),
      timestamp: new Date(),
      type: params.type,
      category: params.category,
      userId: user?.id,
      userName: user?.name,
      userRole: user?.role,
      action: params.action,
      description: params.description,
      metadata: params.metadata,
      error: params.error,
      duration: params.duration,
      userAgent: navigator.userAgent,
    };

    this.logs.unshift(log); // Add to beginning
    
    // Keep only last maxLogs
    if (this.logs.length > this.maxLogs) {
      this.logs = this.logs.slice(0, this.maxLogs);
    }

    // Also persist to localStorage for page refreshes
    this.persistLogs();

    // Log to console in development
    if (typeof process !== 'undefined' && process.env.NODE_ENV === 'development') {
      const emoji = this.getEmojiForType(params.type);
      console.log(`${emoji} [${params.category}] ${params.action}`, log);
    }
  }

  /**
   * Log project actions
   */
  logProjectAction(action: 'CREATE' | 'UPDATE' | 'DELETE' | 'VIEW', projectId: string, projectName: string, metadata?: Record<string, any>): void {
    this.log({
      type: action,
      category: 'PROJECT',
      action: `${action.toLowerCase()}_project`,
      description: `${action} project: ${projectName}`,
      metadata: { projectId, projectName, ...metadata },
    });
  }

  /**
   * Log user actions
   */
  logUserAction(action: 'CREATE' | 'UPDATE' | 'DELETE', targetUserId: string, targetUserName: string): void {
    this.log({
      type: action,
      category: 'USER',
      action: `${action.toLowerCase()}_user`,
      description: `${action} user: ${targetUserName}`,
      metadata: { targetUserId, targetUserName },
    });
  }

  /**
   * Log authentication events
   */
  logAuth(action: 'LOGIN' | 'LOGOUT', userId: string, userName: string): void {
    this.log({
      type: action,
      category: 'AUTH',
      action: action.toLowerCase(),
      description: `User ${action.toLowerCase()}: ${userName}`,
      metadata: { userId, userName },
    });
  }

  /**
   * Log API calls
   */
  logApiCall(endpoint: string, method: string, duration: number, success: boolean, error?: Error): void {
    this.log({
      type: success ? 'API_CALL' : 'ERROR',
      category: 'API',
      action: 'api_call',
      description: `${method} ${endpoint}`,
      metadata: { endpoint, method, success },
      error: error ? {
        message: error.message,
        stack: error.stack,
        code: (error as any).code,
      } : undefined,
      duration,
    });
  }

  /**
   * Log errors
   */
  logError(error: Error, context: string, metadata?: Record<string, any>): void {
    this.log({
      type: 'ERROR',
      category: 'SYSTEM',
      action: 'error',
      description: `Error in ${context}: ${error.message}`,
      metadata,
      error: {
        message: error.message,
        stack: error.stack,
        code: (error as any).code,
      },
    });
  }

  /**
   * Log permission denied
   */
  logPermissionDenied(action: string, requiredPermission: string): void {
    this.log({
      type: 'PERMISSION_DENIED',
      category: 'SECURITY',
      action: 'permission_denied',
      description: `Access denied: ${action} (requires ${requiredPermission})`,
      metadata: { action, requiredPermission },
    });
  }

  /**
   * Get all logs
   */
  getLogs(): ActivityLog[] {
    return [...this.logs];
  }

  /**
   * Get filtered logs
   */
  getFilteredLogs(filter: {
    type?: ActivityType[];
    category?: ActivityCategory[];
    search?: string;
    startDate?: Date;
    endDate?: Date;
  }): ActivityLog[] {
    let filtered = this.logs;

    if (filter.type && filter.type.length > 0) {
      filtered = filtered.filter(log => filter.type!.includes(log.type));
    }

    if (filter.category && filter.category.length > 0) {
      filtered = filtered.filter(log => filter.category!.includes(log.category));
    }

    if (filter.search) {
      const search = filter.search.toLowerCase();
      filtered = filtered.filter(log => 
        log.action.toLowerCase().includes(search) ||
        log.description.toLowerCase().includes(search) ||
        log.userName?.toLowerCase().includes(search)
      );
    }

    if (filter.startDate) {
      filtered = filtered.filter(log => log.timestamp >= filter.startDate!);
    }

    if (filter.endDate) {
      filtered = filtered.filter(log => log.timestamp <= filter.endDate!);
    }

    return filtered;
  }

  /**
   * Clear all logs
   */
  clearLogs(): void {
    this.logs = [];
    this.persistLogs();
  }

  /**
   * Export logs as JSON
   */
  exportLogs(): string {
    return JSON.stringify(this.logs, null, 2);
  }

  /**
   * Get activity statistics
   */
  getStats(): {
    totalActions: number;
    errorCount: number;
    recentErrors: ActivityLog[];
    topActions: Array<{ action: string; count: number }>;
  } {
    const errorLogs = this.logs.filter(log => log.type === 'ERROR');
    
    // Count actions
    const actionCounts: Record<string, number> = {};
    this.logs.forEach(log => {
      actionCounts[log.action] = (actionCounts[log.action] || 0) + 1;
    });

    const topActions = Object.entries(actionCounts)
      .map(([action, count]) => ({ action, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    return {
      totalActions: this.logs.length,
      errorCount: errorLogs.length,
      recentErrors: errorLogs.slice(0, 10),
      topActions,
    };
  }

  // Private methods

  private getCurrentUser() {
    try {
      const authData = localStorage.getItem('auth');
      if (authData) {
        const { user } = JSON.parse(authData);
        return user;
      }
    } catch (e) {
      // Ignore
    }
    return null;
  }

  private generateId(): string {
    return `log_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private persistLogs(): void {
    try {
      // Keep only last 500 in localStorage (performance)
      const logsToStore = this.logs.slice(0, 500);
      localStorage.setItem('activity_logs', JSON.stringify(logsToStore));
    } catch (e) {
      console.error('Failed to persist logs:', e);
    }
  }

  private loadLogs(): void {
    try {
      const stored = localStorage.getItem('activity_logs');
      if (stored) {
        this.logs = JSON.parse(stored).map((log: any) => ({
          ...log,
          timestamp: new Date(log.timestamp),
        }));
      }
    } catch (e) {
      console.error('Failed to load logs:', e);
    }
  }

  private getEmojiForType(type: ActivityType): string {
    const emojiMap: Record<ActivityType, string> = {
      CREATE: '✨',
      UPDATE: '📝',
      DELETE: '🗑️',
      VIEW: '👁️',
      LOGIN: '🔐',
      LOGOUT: '👋',
      ERROR: '❌',
      API_CALL: '🌐',
      PERMISSION_DENIED: '🚫',
    };
    return emojiMap[type] || '📋';
  }

  // Initialize
  constructor() {
    this.loadLogs();
  }
}

// Export singleton instance
export const activityLogger = new ActivityLoggerService();

