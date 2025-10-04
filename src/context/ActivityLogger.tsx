/**
 * Admin Activity Logger Context
 * Tracks all admin actions for audit and debugging purposes
 */

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { useAuth } from './auth/AuthProvider';

export interface ActivityLogEntry {
  id: string;
  timestamp: Date;
  userId: string;
  userName: string;
  userEmail: string;
  action: string;
  resource: string;
  resourceId?: string;
  details: Record<string, any>;
  ipAddress?: string;
  userAgent?: string;
  success: boolean;
  errorMessage?: string;
  duration?: number; // milliseconds
}

interface ActivityLoggerContextType {
  logs: ActivityLogEntry[];
  logActivity: (activity: Omit<ActivityLogEntry, 'id' | 'timestamp' | 'userId' | 'userName' | 'userEmail'>) => void;
  clearLogs: () => void;
  exportLogs: () => void;
  getLogsByUser: (userId: string) => ActivityLogEntry[];
  getLogsByResource: (resource: string, resourceId?: string) => ActivityLogEntry[];
  getLogsByAction: (action: string) => ActivityLogEntry[];
  getRecentLogs: (limit?: number) => ActivityLogEntry[];
}

const ActivityLoggerContext = createContext<ActivityLoggerContextType | undefined>(undefined);

export const useActivityLogger = () => {
  const context = useContext(ActivityLoggerContext);
  if (!context) {
    throw new Error('useActivityLogger must be used within an ActivityLoggerProvider');
  }
  return context;
};

interface ActivityLoggerProviderProps {
  children: ReactNode;
}

export const ActivityLoggerProvider: React.FC<ActivityLoggerProviderProps> = ({ children }) => {
  const { user } = useAuth();
  const [logs, setLogs] = useState<ActivityLogEntry[]>([]);

  const logActivity = useCallback((activity: Omit<ActivityLogEntry, 'id' | 'timestamp' | 'userId' | 'userName' | 'userEmail'>) => {
    if (!user) return;

    const newLog: ActivityLogEntry = {
      id: Math.random().toString(36).substr(2, 9) + Date.now().toString(36),
      timestamp: new Date(),
      userId: user.id || 'unknown',
      userName: user.name || 'Unknown User',
      userEmail: user.email || 'unknown@example.com',
      ...activity
    };

    setLogs(prev => [newLog, ...prev].slice(0, 1000)); // Keep last 1000 logs

    // Also log to console for debugging
    console.log('🔍 Admin Activity:', {
      user: `${user.name} (${user.email})`,
      action: activity.action,
      resource: activity.resource,
      resourceId: activity.resourceId,
      success: activity.success,
      details: activity.details
    });
  }, [user]);

  const clearLogs = useCallback(() => {
    setLogs([]);
  }, []);

  const exportLogs = useCallback(() => {
    const dataStr = JSON.stringify(logs, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `admin-activity-logs-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [logs]);

  const getLogsByUser = useCallback((userId: string) => {
    return logs.filter(log => log.userId === userId);
  }, [logs]);

  const getLogsByResource = useCallback((resource: string, resourceId?: string) => {
    return logs.filter(log => 
      log.resource === resource && 
      (resourceId ? log.resourceId === resourceId : true)
    );
  }, [logs]);

  const getLogsByAction = useCallback((action: string) => {
    return logs.filter(log => log.action === action);
  }, [logs]);

  const getRecentLogs = useCallback((limit: number = 50) => {
    return logs.slice(0, limit);
  }, [logs]);

  const value: ActivityLoggerContextType = {
    logs,
    logActivity,
    clearLogs,
    exportLogs,
    getLogsByUser,
    getLogsByResource,
    getLogsByAction,
    getRecentLogs
  };

  return (
    <ActivityLoggerContext.Provider value={value}>
      {children}
    </ActivityLoggerContext.Provider>
  );
};

// Helper hooks for common activities
export const useActivityTracking = () => {
  const { logActivity } = useActivityLogger();

  const trackPageView = useCallback((page: string) => {
    logActivity({
      action: 'page_view',
      resource: 'page',
      resourceId: page,
      details: { page },
      success: true
    });
  }, [logActivity]);

  const trackButtonClick = useCallback((buttonName: string, context?: string) => {
    logActivity({
      action: 'button_click',
      resource: 'ui_element',
      resourceId: buttonName,
      details: { buttonName, context },
      success: true
    });
  }, [logActivity]);

  const trackFormSubmit = useCallback((formName: string, success: boolean, details?: Record<string, any>) => {
    logActivity({
      action: 'form_submit',
      resource: 'form',
      resourceId: formName,
      details: { formName, ...details },
      success
    });
  }, [logActivity]);

  const trackFileUpload = useCallback((fileName: string, fileSize: number, success: boolean, errorMessage?: string) => {
    logActivity({
      action: 'file_upload',
      resource: 'file',
      resourceId: fileName,
      details: { fileName, fileSize },
      success,
      errorMessage
    });
  }, [logActivity]);

  const trackCRUDOperation = useCallback((
    operation: 'create' | 'read' | 'update' | 'delete',
    resource: string,
    resourceId?: string,
    success: boolean = true,
    details?: Record<string, any>
  ) => {
    logActivity({
      action: `crud_${operation}`,
      resource,
      resourceId,
      details: { operation, ...details },
      success
    });
  }, [logActivity]);

  const trackAPICall = useCallback((
    endpoint: string,
    method: string,
    success: boolean,
    duration?: number,
    errorMessage?: string
  ) => {
    logActivity({
      action: 'api_call',
      resource: 'api',
      resourceId: endpoint,
      details: { endpoint, method, duration },
      success,
      errorMessage,
      duration
    });
  }, [logActivity]);

  return {
    trackPageView,
    trackButtonClick,
    trackFormSubmit,
    trackFileUpload,
    trackCRUDOperation,
    trackAPICall
  };
};

export default ActivityLoggerProvider;
