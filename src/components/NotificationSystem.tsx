/**
 * Notification System
 * Toast notifications for user feedback
 */

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

export type NotificationType = 'success' | 'error' | 'warning' | 'info' | 'progress';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message?: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
  // Progress-specific properties
  progress?: {
    progress: number;
    status: 'uploading' | 'processing' | 'completed' | 'error';
    fileName: string;
    fileSize: number;
    uploadedBytes: number;
    speed?: number;
    estimatedTime?: number;
    onCancel?: () => void;
    onRetry?: () => void;
  };
}

interface NotificationContextType {
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id'>) => void;
  removeNotification: (id: string) => void;
  updateNotification: (id: string, updates: Partial<Notification>) => void;
  clearAll: () => void;
  success: (title: string, message?: string) => void;
  error: (title: string, message?: string) => void;
  warning: (title: string, message?: string) => void;
  info: (title: string, message?: string) => void;
  progress: (id: string, title: string, progressData: Notification['progress']) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

interface NotificationProviderProps {
  children: ReactNode;
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const addNotification = useCallback((notification: Omit<Notification, 'id'>) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newNotification: Notification = {
      ...notification,
      id,
      duration: notification.duration ?? 5000
    };

    setNotifications(prev => [...prev, newNotification]);

    // Auto remove after duration
    if (newNotification.duration && newNotification.duration > 0) {
      setTimeout(() => {
        removeNotification(id);
      }, newNotification.duration);
    }
  }, []);

  const removeNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  }, []);

  const updateNotification = useCallback((id: string, updates: Partial<Notification>) => {
    setNotifications(prev => prev.map(notification => 
      notification.id === id ? { ...notification, ...updates } : notification
    ));
  }, []);

  const clearAll = useCallback(() => {
    setNotifications([]);
  }, []);

  const success = useCallback((title: string, message?: string) => {
    addNotification({ type: 'success', title, message });
  }, [addNotification]);

  const error = useCallback((title: string, message?: string) => {
    addNotification({ type: 'error', title, message, duration: 7000 });
  }, [addNotification]);

  const warning = useCallback((title: string, message?: string) => {
    addNotification({ type: 'warning', title, message, duration: 6000 });
  }, [addNotification]);

  const info = useCallback((title: string, message?: string) => {
    addNotification({ type: 'info', title, message });
  }, [addNotification]);

  const progress = useCallback((id: string, title: string, progressData: Notification['progress']) => {
    const existingNotification = notifications.find(n => n.id === id);
    if (existingNotification) {
      updateNotification(id, { progress: progressData });
    } else {
      addNotification({ 
        type: 'progress', 
        title, 
        progress: progressData,
        duration: 0 // Progress notifications don't auto-dismiss
      });
    }
  }, [addNotification, updateNotification, notifications]);

  const value: NotificationContextType = {
    notifications,
    addNotification,
    removeNotification,
    updateNotification,
    clearAll,
    success,
    error,
    warning,
    info,
    progress
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <NotificationContainer />
    </NotificationContext.Provider>
  );
};

const NotificationContainer: React.FC = () => {
  const { notifications, removeNotification } = useNotifications();

  if (notifications.length === 0) return null;

  return (
    <div style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      zIndex: 10000,
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      maxWidth: '400px'
    }}>
      {notifications.map(notification => (
        <NotificationItem
          key={notification.id}
          notification={notification}
          onRemove={removeNotification}
        />
      ))}
    </div>
  );
};

interface NotificationItemProps {
  notification: Notification;
  onRemove: (id: string) => void;
}

const NotificationItem: React.FC<NotificationItemProps> = ({ notification, onRemove }) => {
  const getNotificationStyles = (type: NotificationType) => {
    const baseStyles = {
      padding: '16px',
      borderRadius: '8px',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
      border: '1px solid',
      position: 'relative' as const,
      animation: 'slideInRight 0.3s ease-out',
      cursor: 'pointer',
      transition: 'all 0.2s ease'
    };

    const typeStyles = {
      success: {
        backgroundColor: '#f0fdf4',
        borderColor: '#22c55e',
        color: '#15803d'
      },
      error: {
        backgroundColor: '#fef2f2',
        borderColor: '#ef4444',
        color: '#dc2626'
      },
      warning: {
        backgroundColor: '#fffbeb',
        borderColor: '#f59e0b',
        color: '#d97706'
      },
      info: {
        backgroundColor: '#eff6ff',
        borderColor: '#3b82f6',
        color: '#2563eb'
      },
      progress: {
        backgroundColor: '#f0f9ff',
        borderColor: '#0ea5e9',
        color: '#0284c7'
      }
    };

    return { ...baseStyles, ...(typeStyles[type] || typeStyles.info) };
  };

  const getIcon = (type: NotificationType) => {
    const icons = {
      success: '✅',
      error: '❌',
      warning: '⚠️',
      info: 'ℹ️',
      progress: '📤'
    };
    return icons[type];
  };

  // Handle progress notifications separately
  if (notification.type === 'progress' && notification.progress) {
    return (
      <div style={{
        background: 'rgba(0, 0, 0, 0.9)',
        border: `2px solid ${notification.progress.status === 'error' ? '#ef4444' : notification.progress.status === 'completed' ? '#10b981' : '#3b82f6'}`,
        borderRadius: '12px',
        padding: '16px',
        marginBottom: '12px',
        minWidth: '320px',
        maxWidth: '400px',
        backdropFilter: 'blur(10px)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '12px'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <span style={{ fontSize: '18px' }}>
              {notification.progress.status === 'uploading' ? '📤' : 
               notification.progress.status === 'processing' ? '⚙️' :
               notification.progress.status === 'completed' ? '✅' : '❌'}
            </span>
            <h4 style={{
              color: '#ffffff',
              margin: '0',
              fontSize: '14px',
              fontWeight: '600'
            }}>
              {notification.title}
            </h4>
          </div>
          
          <div style={{ display: 'flex', gap: '8px' }}>
            {notification.progress.status === 'uploading' && notification.progress.onCancel && (
              <button
                onClick={notification.progress.onCancel}
                style={{
                  background: 'transparent',
                  border: '1px solid #ef4444',
                  color: '#ef4444',
                  borderRadius: '4px',
                  padding: '4px 8px',
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
            )}
            
            {notification.progress.status === 'error' && notification.progress.onRetry && (
              <button
                onClick={notification.progress.onRetry}
                style={{
                  background: 'transparent',
                  border: '1px solid #3b82f6',
                  color: '#3b82f6',
                  borderRadius: '4px',
                  padding: '4px 8px',
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                Retry
              </button>
            )}
          </div>
        </div>

        {/* File Info */}
        <div style={{
          color: '#cccccc',
          fontSize: '12px',
          marginBottom: '8px',
          wordBreak: 'break-all'
        }}>
          {notification.progress.fileName}
        </div>

        {/* Progress Bar */}
        <div style={{
          width: '100%',
          height: '6px',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '3px',
          overflow: 'hidden',
          marginBottom: '8px'
        }}>
          <div style={{
            width: `${notification.progress.progress}%`,
            height: '100%',
            background: `linear-gradient(90deg, ${notification.progress.status === 'error' ? '#ef4444' : notification.progress.status === 'completed' ? '#10b981' : '#3b82f6'} 0%, ${notification.progress.status === 'error' ? '#ef4444' : notification.progress.status === 'completed' ? '#10b981' : '#3b82f6'}80 100%)`,
            transition: 'width 0.3s ease',
            borderRadius: '3px'
          }} />
        </div>

        {/* Progress Info */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '11px',
          color: '#aaaaaa'
        }}>
          <span>
            {Math.round(notification.progress.uploadedBytes / 1024)} KB / {Math.round(notification.progress.fileSize / 1024)} KB
          </span>
          <span>
            {notification.progress.progress.toFixed(1)}%
          </span>
        </div>

        {/* Speed and ETA */}
        {notification.progress.speed && notification.progress.speed > 0 && (
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '11px',
            color: '#aaaaaa',
            marginTop: '4px'
          }}>
            <span>Speed: {Math.round(notification.progress.speed / 1024)} KB/s</span>
            {notification.progress.estimatedTime && notification.progress.estimatedTime > 0 && (
              <span>ETA: {Math.round(notification.progress.estimatedTime)}s</span>
            )}
          </div>
        )}

        {/* Status Message */}
        <div style={{
          fontSize: '11px',
          color: notification.progress.status === 'error' ? '#ef4444' : notification.progress.status === 'completed' ? '#10b981' : '#3b82f6',
          marginTop: '8px',
          textTransform: 'capitalize',
          fontWeight: '500'
        }}>
          {notification.progress.status === 'uploading' && 'Uploading...'}
          {notification.progress.status === 'processing' && 'Processing...'}
          {notification.progress.status === 'completed' && 'Upload completed'}
          {notification.progress.status === 'error' && 'Upload failed'}
        </div>
      </div>
    );
  }

  return (
    <div
      style={getNotificationStyles(notification.type)}
      onClick={() => onRemove(notification.id)}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
        <span style={{ fontSize: '18px', flexShrink: 0 }}>
          {getIcon(notification.type)}
        </span>
        
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ 
            fontWeight: '600', 
            fontSize: '14px', 
            marginBottom: notification.message ? '4px' : '0',
            wordBreak: 'break-word'
          }}>
            {notification.title}
          </div>
          
          {notification.message && (
            <div style={{ 
              fontSize: '13px', 
              opacity: 0.8,
              wordBreak: 'break-word'
            }}>
              {notification.message}
            </div>
          )}
          
          {notification.action && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                notification.action!.onClick();
                onRemove(notification.id);
              }}
              style={{
                marginTop: '8px',
                padding: '4px 8px',
                fontSize: '12px',
                fontWeight: '500',
                border: 'none',
                borderRadius: '4px',
                backgroundColor: 'rgba(0, 0, 0, 0.1)',
                cursor: 'pointer',
                transition: 'background-color 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.1)';
              }}
            >
              {notification.action.label}
            </button>
          )}
        </div>
        
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove(notification.id);
          }}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '16px',
            cursor: 'pointer',
            opacity: 0.6,
            padding: '0',
            width: '20px',
            height: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '50%',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = '1';
            e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = '0.6';
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          ×
        </button>
      </div>
      
      <style>{`
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};
