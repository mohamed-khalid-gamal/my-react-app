/**
 * Admin Console Page
 * View and manage admin activity logs
 */

import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/auth/AuthProvider';
import { useActivityLogger } from '../../context/ActivityLogger';
import { useNotifications } from '../../components/NotificationSystem';
import { AdminLayout } from '../../components/AdminLayout';

export const AdminConsolePage: React.FC = () => {
  const { user } = useAuth();
  const { logs, clearLogs, exportLogs, getLogsByUser, getLogsByResource, getLogsByAction, getRecentLogs } = useActivityLogger();
  const { success, error } = useNotifications();
  
  const [filteredLogs, setFilteredLogs] = useState(logs);
  const [filter, setFilter] = useState({
    user: '',
    action: '',
    resource: '',
    success: 'all' as 'all' | 'true' | 'false',
    dateRange: '24h' as '1h' | '24h' | '7d' | '30d' | 'all'
  });
  const [selectedLog, setSelectedLog] = useState<any>(null);

  useEffect(() => {
    applyFilters();
  }, [logs, filter]);

  const applyFilters = () => {
    let filtered = [...logs];

    // Filter by user
    if (filter.user) {
      filtered = filtered.filter(log => 
        log.userName.toLowerCase().includes(filter.user.toLowerCase()) ||
        log.userEmail.toLowerCase().includes(filter.user.toLowerCase())
      );
    }

    // Filter by action
    if (filter.action) {
      filtered = filtered.filter(log => 
        log.action.toLowerCase().includes(filter.action.toLowerCase())
      );
    }

    // Filter by resource
    if (filter.resource) {
      filtered = filtered.filter(log => 
        log.resource.toLowerCase().includes(filter.resource.toLowerCase())
      );
    }

    // Filter by success status
    if (filter.success !== 'all') {
      filtered = filtered.filter(log => 
        log.success === (filter.success === 'true')
      );
    }

    // Filter by date range
    const now = new Date();
    const dateFilters = {
      '1h': new Date(now.getTime() - 60 * 60 * 1000),
      '24h': new Date(now.getTime() - 24 * 60 * 60 * 1000),
      '7d': new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000),
      '30d': new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000),
      'all': new Date(0)
    };

    if (filter.dateRange !== 'all') {
      filtered = filtered.filter(log => 
        new Date(log.timestamp) >= dateFilters[filter.dateRange]
      );
    }

    setFilteredLogs(filtered);
  };

  const handleClearLogs = () => {
    if (window.confirm('Are you sure you want to clear all activity logs? This action cannot be undone.')) {
      clearLogs();
      success('Activity logs cleared successfully');
    }
  };

  const handleExportLogs = () => {
    try {
      exportLogs();
      success('Activity logs exported successfully');
    } catch (err) {
      error('Failed to export logs', err instanceof Error ? err.message : 'Unknown error');
    }
  };

  const formatTimestamp = (timestamp: Date | string) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  const getStatusColor = (success: boolean) => {
    return success ? '#10b981' : '#ef4444';
  };

  const getStatusIcon = (success: boolean) => {
    return success ? '✅' : '❌';
  };

  const getActionIcon = (action: string) => {
    const icons: Record<string, string> = {
      'page_view': '👁️',
      'button_click': '🖱️',
      'form_submit': '📝',
      'file_upload': '📤',
      'crud_create': '➕',
      'crud_read': '👁️',
      'crud_update': '✏️',
      'crud_delete': '🗑️',
      'api_call': '🔗'
    };
    return icons[action] || '📋';
  };

  return (
    <AdminLayout title="Admin Console" subtitle="Activity logs and system monitoring">
      <div style={{ color: '#ffffff' }}>
        {/* Filters */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '12px',
          padding: '20px',
          marginBottom: '20px',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <h3 style={{ 
            color: '#ffffff', 
            marginBottom: '15px', 
            fontSize: '1.1rem',
            fontWeight: '600'
          }}>
            🔍 Filters
          </h3>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '15px',
            marginBottom: '15px'
          }}>
            <div>
              <label style={{ 
                display: 'block', 
                color: '#cccccc', 
                fontSize: '12px', 
                marginBottom: '5px' 
              }}>
                User
              </label>
              <input
                type="text"
                placeholder="Search by name or email"
                value={filter.user}
                onChange={(e) => setFilter(prev => ({ ...prev, user: e.target.value }))}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#ffffff',
                  fontSize: '14px'
                }}
              />
            </div>

            <div>
              <label style={{ 
                display: 'block', 
                color: '#cccccc', 
                fontSize: '12px', 
                marginBottom: '5px' 
              }}>
                Action
              </label>
              <select
                value={filter.action}
                onChange={(e) => setFilter(prev => ({ ...prev, action: e.target.value }))}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#ffffff',
                  fontSize: '14px'
                }}
              >
                <option value="">All Actions</option>
                <option value="page_view">Page View</option>
                <option value="button_click">Button Click</option>
                <option value="form_submit">Form Submit</option>
                <option value="file_upload">File Upload</option>
                <option value="crud_create">Create</option>
                <option value="crud_read">Read</option>
                <option value="crud_update">Update</option>
                <option value="crud_delete">Delete</option>
                <option value="api_call">API Call</option>
              </select>
            </div>

            <div>
              <label style={{ 
                display: 'block', 
                color: '#cccccc', 
                fontSize: '12px', 
                marginBottom: '5px' 
              }}>
                Resource
              </label>
              <input
                type="text"
                placeholder="Search by resource"
                value={filter.resource}
                onChange={(e) => setFilter(prev => ({ ...prev, resource: e.target.value }))}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#ffffff',
                  fontSize: '14px'
                }}
              />
            </div>

            <div>
              <label style={{ 
                display: 'block', 
                color: '#cccccc', 
                fontSize: '12px', 
                marginBottom: '5px' 
              }}>
                Status
              </label>
              <select
                value={filter.success}
                onChange={(e) => setFilter(prev => ({ ...prev, success: e.target.value as any }))}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#ffffff',
                  fontSize: '14px'
                }}
              >
                <option value="all">All Status</option>
                <option value="true">Success</option>
                <option value="false">Failed</option>
              </select>
            </div>

            <div>
              <label style={{ 
                display: 'block', 
                color: '#cccccc', 
                fontSize: '12px', 
                marginBottom: '5px' 
              }}>
                Date Range
              </label>
              <select
                value={filter.dateRange}
                onChange={(e) => setFilter(prev => ({ ...prev, dateRange: e.target.value as any }))}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#ffffff',
                  fontSize: '14px'
                }}
              >
                <option value="1h">Last Hour</option>
                <option value="24h">Last 24 Hours</option>
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
                <option value="all">All Time</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
            <button
              onClick={handleExportLogs}
              style={{
                padding: '8px 16px',
                borderRadius: '6px',
                border: '1px solid #3b82f6',
                background: 'transparent',
                color: '#3b82f6',
                fontSize: '14px',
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
              📥 Export Logs
            </button>
            
            <button
              onClick={handleClearLogs}
              style={{
                padding: '8px 16px',
                borderRadius: '6px',
                border: '1px solid #ef4444',
                background: 'transparent',
                color: '#ef4444',
                fontSize: '14px',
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
              🗑️ Clear Logs
            </button>
          </div>
        </div>

        {/* Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '15px',
          marginBottom: '20px'
        }}>
          <div style={{
            background: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            borderRadius: '8px',
            padding: '15px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '24px', marginBottom: '5px' }}>📊</div>
            <div style={{ color: '#10b981', fontSize: '18px', fontWeight: '600' }}>
              {filteredLogs.length}
            </div>
            <div style={{ color: '#cccccc', fontSize: '12px' }}>Total Logs</div>
          </div>

          <div style={{
            background: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            borderRadius: '8px',
            padding: '15px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '24px', marginBottom: '5px' }}>✅</div>
            <div style={{ color: '#10b981', fontSize: '18px', fontWeight: '600' }}>
              {filteredLogs.filter(log => log.success).length}
            </div>
            <div style={{ color: '#cccccc', fontSize: '12px' }}>Successful</div>
          </div>

          <div style={{
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            borderRadius: '8px',
            padding: '15px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '24px', marginBottom: '5px' }}>❌</div>
            <div style={{ color: '#ef4444', fontSize: '18px', fontWeight: '600' }}>
              {filteredLogs.filter(log => !log.success).length}
            </div>
            <div style={{ color: '#cccccc', fontSize: '12px' }}>Failed</div>
          </div>

          <div style={{
            background: 'rgba(59, 130, 246, 0.1)',
            border: '1px solid rgba(59, 130, 246, 0.3)',
            borderRadius: '8px',
            padding: '15px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '24px', marginBottom: '5px' }}>👥</div>
            <div style={{ color: '#3b82f6', fontSize: '18px', fontWeight: '600' }}>
              {new Set(filteredLogs.map(log => log.userId)).size}
            </div>
            <div style={{ color: '#cccccc', fontSize: '12px' }}>Active Users</div>
          </div>
        </div>

        {/* Logs Table */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '12px',
          padding: '20px',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <h3 style={{ 
            color: '#ffffff', 
            marginBottom: '15px', 
            fontSize: '1.1rem',
            fontWeight: '600'
          }}>
            📋 Activity Logs ({filteredLogs.length})
          </h3>

          {filteredLogs.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '40px',
              color: '#888888'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '15px' }}>📭</div>
              <div>No activity logs found matching your filters</div>
            </div>
          ) : (
            <div style={{
              maxHeight: '600px',
              overflowY: 'auto',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '8px'
            }}>
              <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: '13px'
              }}>
                <thead>
                  <tr style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.2)'
                  }}>
                    <th style={{ padding: '12px', textAlign: 'left', color: '#ffffff' }}>Time</th>
                    <th style={{ padding: '12px', textAlign: 'left', color: '#ffffff' }}>User</th>
                    <th style={{ padding: '12px', textAlign: 'left', color: '#ffffff' }}>Action</th>
                    <th style={{ padding: '12px', textAlign: 'left', color: '#ffffff' }}>Resource</th>
                    <th style={{ padding: '12px', textAlign: 'left', color: '#ffffff' }}>Status</th>
                    <th style={{ padding: '12px', textAlign: 'left', color: '#ffffff' }}>Details</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLogs.map((log) => (
                    <tr
                      key={log.id}
                      style={{
                        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                        cursor: 'pointer',
                        transition: 'background 0.2s ease'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.background = 'transparent';
                      }}
                      onClick={() => setSelectedLog(log)}
                    >
                      <td style={{ padding: '12px', color: '#cccccc' }}>
                        {formatTimestamp(log.timestamp)}
                      </td>
                      <td style={{ padding: '12px', color: '#ffffff' }}>
                        <div style={{ fontWeight: '500' }}>{log.userName}</div>
                        <div style={{ fontSize: '11px', color: '#888888' }}>{log.userEmail}</div>
                      </td>
                      <td style={{ padding: '12px', color: '#ffffff' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span>{getActionIcon(log.action)}</span>
                          <span style={{ textTransform: 'capitalize' }}>
                            {log.action.replace('_', ' ')}
                          </span>
                        </div>
                      </td>
                      <td style={{ padding: '12px', color: '#cccccc' }}>
                        {log.resource}
                        {log.resourceId && (
                          <div style={{ fontSize: '11px', color: '#888888' }}>
                            ID: {log.resourceId}
                          </div>
                        )}
                      </td>
                      <td style={{ padding: '12px' }}>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          color: getStatusColor(log.success)
                        }}>
                          <span>{getStatusIcon(log.success)}</span>
                          <span style={{ textTransform: 'capitalize' }}>
                            {log.success ? 'Success' : 'Failed'}
                          </span>
                        </div>
                        {log.errorMessage && (
                          <div style={{ fontSize: '11px', color: '#ef4444', marginTop: '2px' }}>
                            {log.errorMessage}
                          </div>
                        )}
                      </td>
                      <td style={{ padding: '12px', color: '#cccccc' }}>
                        {log.duration && (
                          <div style={{ fontSize: '11px' }}>
                            {log.duration}ms
                          </div>
                        )}
                        <div style={{ fontSize: '11px', color: '#888888' }}>
                          Click to view details
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Log Details Modal */}
        {selectedLog && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10000,
            padding: '20px'
          }}
          onClick={() => setSelectedLog(null)}
          >
            <div style={{
              background: 'rgba(0, 0, 0, 0.95)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '12px',
              padding: '20px',
              maxWidth: '600px',
              width: '100%',
              maxHeight: '80vh',
              overflowY: 'auto'
            }}
            onClick={(e) => e.stopPropagation()}
            >
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '20px'
              }}>
                <h3 style={{ color: '#ffffff', margin: 0 }}>Log Details</h3>
                <button
                  onClick={() => setSelectedLog(null)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#ffffff',
                    fontSize: '20px',
                    cursor: 'pointer'
                  }}
                >
                  ✕
                </button>
              </div>

              <div style={{ color: '#ffffff' }}>
                <div style={{ marginBottom: '15px' }}>
                  <strong style={{ color: '#ffffff' }}>Timestamp:</strong> {formatTimestamp(selectedLog.timestamp)}
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <strong style={{ color: '#ffffff' }}>User:</strong> {selectedLog.userName} ({selectedLog.userEmail})
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <strong style={{ color: '#ffffff' }}>Action:</strong> {selectedLog.action}
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <strong style={{ color: '#ffffff' }}>Resource:</strong> {selectedLog.resource}
                  {selectedLog.resourceId && ` (ID: ${selectedLog.resourceId})`}
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <strong style={{ color: '#ffffff' }}>Status:</strong> 
                  <span style={{ color: getStatusColor(selectedLog.success), marginLeft: '8px' }}>
                    {getStatusIcon(selectedLog.success)} {selectedLog.success ? 'Success' : 'Failed'}
                  </span>
                </div>
                {selectedLog.errorMessage && (
                  <div style={{ marginBottom: '15px' }}>
                    <strong style={{ color: '#ffffff' }}>Error:</strong> 
                    <span style={{ color: '#ef4444', marginLeft: '8px' }}>{selectedLog.errorMessage}</span>
                  </div>
                )}
                {selectedLog.duration && (
                  <div style={{ marginBottom: '15px' }}>
                    <strong style={{ color: '#ffffff' }}>Duration:</strong> {selectedLog.duration}ms
                  </div>
                )}
                <div style={{ marginBottom: '15px' }}>
                  <strong style={{ color: '#ffffff' }}>Details:</strong>
                  <pre style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    padding: '10px',
                    borderRadius: '6px',
                    marginTop: '8px',
                    fontSize: '12px',
                    overflow: 'auto',
                    maxHeight: '200px'
                  }}>
                    {JSON.stringify(selectedLog.details, null, 2)}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminConsolePage;