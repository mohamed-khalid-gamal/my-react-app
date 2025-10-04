/**
 * Progress Notification Component
 * Shows upload progress with detailed status
 */

import React from 'react';

export interface ProgressNotificationProps {
  id: string;
  title: string;
  progress: number;
  status: 'uploading' | 'processing' | 'completed' | 'error';
  fileName: string;
  fileSize: number;
  uploadedBytes: number;
  speed?: number; // bytes per second
  estimatedTime?: number; // seconds remaining
  onCancel?: () => void;
  onRetry?: () => void;
}

export const ProgressNotification: React.FC<ProgressNotificationProps> = ({
  id,
  title,
  progress,
  status,
  fileName,
  fileSize,
  uploadedBytes,
  speed,
  estimatedTime,
  onCancel,
  onRetry
}) => {
  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatSpeed = (bytesPerSecond: number): string => {
    return `${formatBytes(bytesPerSecond)}/s`;
  };

  const formatTime = (seconds: number): string => {
    if (seconds < 60) return `${Math.round(seconds)}s`;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.round(seconds % 60);
    return `${minutes}m ${remainingSeconds}s`;
  };

  const getStatusColor = () => {
    switch (status) {
      case 'uploading': return '#3b82f6';
      case 'processing': return '#f59e0b';
      case 'completed': return '#10b981';
      case 'error': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'uploading': return '📤';
      case 'processing': return '⚙️';
      case 'completed': return '✅';
      case 'error': return '❌';
      default: return '📁';
    }
  };

  return (
    <div style={{
      background: 'rgba(0, 0, 0, 0.9)',
      border: `2px solid ${getStatusColor()}`,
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
          <span style={{ fontSize: '18px' }}>{getStatusIcon()}</span>
          <h4 style={{
            color: '#ffffff',
            margin: '0',
            fontSize: '14px',
            fontWeight: '600'
          }}>
            {title}
          </h4>
        </div>
        
        <div style={{ display: 'flex', gap: '8px' }}>
          {status === 'uploading' && onCancel && (
            <button
              onClick={onCancel}
              style={{
                background: 'transparent',
                border: '1px solid #ef4444',
                color: '#ef4444',
                borderRadius: '4px',
                padding: '4px 8px',
                fontSize: '12px',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = '#ef4444';
                e.currentTarget.style.color = '#ffffff';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = '#ef4444';
              }}
            >
              Cancel
            </button>
          )}
          
          {status === 'error' && onRetry && (
            <button
              onClick={onRetry}
              style={{
                background: 'transparent',
                border: '1px solid #3b82f6',
                color: '#3b82f6',
                borderRadius: '4px',
                padding: '4px 8px',
                fontSize: '12px',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = '#3b82f6';
                e.currentTarget.style.color = '#ffffff';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = '#3b82f6';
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
        {fileName}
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
          width: `${progress}%`,
          height: '100%',
          background: `linear-gradient(90deg, ${getStatusColor()} 0%, ${getStatusColor()}80 100%)`,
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
          {formatBytes(uploadedBytes)} / {formatBytes(fileSize)}
        </span>
        <span>
          {progress.toFixed(1)}%
        </span>
      </div>

      {/* Speed and ETA */}
      {(speed && speed > 0) && (
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '11px',
          color: '#aaaaaa',
          marginTop: '4px'
        }}>
          <span>Speed: {formatSpeed(speed)}</span>
          {estimatedTime && estimatedTime > 0 && (
            <span>ETA: {formatTime(estimatedTime)}</span>
          )}
        </div>
      )}

      {/* Status Message */}
      <div style={{
        fontSize: '11px',
        color: getStatusColor(),
        marginTop: '8px',
        textTransform: 'capitalize',
        fontWeight: '500'
      }}>
        {status === 'uploading' && 'Uploading...'}
        {status === 'processing' && 'Processing...'}
        {status === 'completed' && 'Upload completed'}
        {status === 'error' && 'Upload failed'}
      </div>
    </div>
  );
};

export default ProgressNotification;
