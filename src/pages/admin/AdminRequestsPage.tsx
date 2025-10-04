/**
 * Admin Requests Page
 * Manage admin access requests
 */

import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/auth/AuthProvider';
import { useNotifications } from '../../components/NotificationSystem';
import { AdminLayout } from '../../components/AdminLayout';
import { adminApi } from '../../api/adminApi';
import type { AdminRequestResponseDto } from '../../types/api';

export const AdminRequestsPage: React.FC = () => {
  const { user } = useAuth();
  const { success, error } = useNotifications();
  const [requests, setRequests] = useState<AdminRequestResponseDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'pending' | 'processed'>('all');

  const fetchRequests = async () => {
    try {
      setIsLoading(true);
      const response = await adminApi.getAdminRequests();
      setRequests(response || []);
    } catch (err) {
      console.error('Failed to fetch admin requests:', err);
      error('Failed to load admin requests');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleProcessRequest = async (requestId: string, approved: boolean, notes?: string) => {
    try {
      setIsProcessing(requestId);
      await adminApi.processAdminRequest(requestId, { approved, adminNotes: notes });
      success(approved ? 'Admin request approved' : 'Admin request rejected');
      await fetchRequests(); // Refresh the list
    } catch (err) {
      console.error('Failed to process admin request:', err);
      error('Failed to process admin request');
    } finally {
      setIsProcessing(null);
    }
  };

  const filteredRequests = requests.filter(request => {
    switch (filter) {
      case 'pending':
        return !request.isProcessed;
      case 'processed':
        return request.isProcessed;
      default:
        return true;
    }
  });

  const getStatusColor = (request: AdminRequestResponseDto) => {
    if (!request.isProcessed) return '#f97316'; // Orange for pending
    return request.isApproved ? '#10b981' : '#ef4444'; // Green for approved, red for rejected
  };

  const getStatusText = (request: AdminRequestResponseDto) => {
    if (!request.isProcessed) return 'Pending';
    return request.isApproved ? 'Approved' : 'Rejected';
  };

  if (isLoading) {
    return (
      <AdminLayout title="Admin Requests" subtitle="Manage admin access requests">
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '400px',
          color: '#ffffff'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{
              width: '40px',
              height: '40px',
              border: '4px solid #ffffff',
              borderTop: '4px solid transparent',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              margin: '0 auto 20px'
            }} />
            <p style={{ fontFamily: "'Inter', sans-serif" }}>Loading admin requests...</p>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="Admin Requests" subtitle="Review and manage admin access requests">
      <div style={{ color: '#ffffff' }}>
        {/* Filters */}
        <div style={{
          marginBottom: '30px',
          display: 'flex',
          gap: '15px',
          alignItems: 'center'
        }}>
          <span style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.9rem',
            color: '#cccccc'
          }}>
            Filter:
          </span>
          {(['all', 'pending', 'processed'] as const).map((filterOption) => (
            <button
              key={filterOption}
              onClick={() => setFilter(filterOption)}
              style={{
                padding: '8px 16px',
                borderRadius: '6px',
                border: '1px solid',
                borderColor: filter === filterOption ? '#ffffff' : 'rgba(255, 255, 255, 0.2)',
                background: filter === filterOption ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                color: filter === filterOption ? '#ffffff' : '#ffffff',
                fontSize: '0.85rem',
                fontFamily: "'Inter', sans-serif",
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                textTransform: 'capitalize'
              }}
            >
              {filterOption} ({requests.filter(r => {
                switch (filterOption) {
                  case 'pending': return !r.isProcessed;
                  case 'processed': return r.isProcessed;
                  default: return true;
                }
              }).length})
            </button>
          ))}
        </div>

        {/* Requests List */}
        <div style={{
          display: 'grid',
          gap: '20px'
        }}>
          {filteredRequests.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '60px 20px',
              color: '#cccccc'
            }}>
              <div style={{
                fontSize: '3rem',
                marginBottom: '20px'
              }}>
                📋
              </div>
              <h3 style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '1.2rem',
                marginBottom: '10px'
              }}>
                No admin requests found
              </h3>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.9rem'
              }}>
                {filter === 'pending' ? 'No pending requests at the moment.' : 
                 filter === 'processed' ? 'No processed requests found.' :
                 'No admin requests have been submitted yet.'}
              </p>
            </div>
          ) : (
            filteredRequests.map((request) => (
              <div
                key={request.id}
                style={{
                  background: 'var(--black-800)',
                  borderRadius: '12px',
                  padding: '25px',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: '20px'
                }}>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '15px',
                      marginBottom: '15px'
                    }}>
                      <div style={{
                        padding: '6px 12px',
                        borderRadius: '20px',
                        background: `${getStatusColor(request)}20`,
                        color: getStatusColor(request),
                        fontSize: '0.8rem',
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: '600'
                      }}>
                        {getStatusText(request)}
                      </div>
                      <div style={{
                        fontSize: '0.8rem',
                        color: '#cccccc',
                        fontFamily: "'Inter', sans-serif"
                      }}>
                        {request.createdAt ? new Date(request.createdAt).toLocaleDateString() : 'Unknown date'}
                      </div>
                    </div>

                    <div style={{
                      marginBottom: '15px'
                    }}>
                      <h3 style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '1.1rem',
                        fontWeight: '600',
                        color: '#ffffff',
                        margin: '0 0 8px 0'
                      }}>
                        {request.userName || 'Unknown User'}
                      </h3>
                      <p style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.9rem',
                        color: '#cccccc',
                        margin: '0 0 10px 0'
                      }}>
                        {request.userEmail || 'No email provided'}
                      </p>
                    </div>

                    {request.reason && (
                      <div style={{
                        marginBottom: '15px'
                      }}>
                        <h4 style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '0.9rem',
                          fontWeight: '600',
                          color: '#ffffff',
                          margin: '0 0 8px 0'
                        }}>
                          Request Reason:
                        </h4>
                        <p style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '0.85rem',
                          color: '#ffffff',
                          margin: '0',
                          lineHeight: '1.5'
                        }}>
                          {request.reason}
                        </p>
                      </div>
                    )}

                    {request.additionalInfo && (
                      <div style={{
                        marginBottom: '15px'
                      }}>
                        <h4 style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '0.9rem',
                          fontWeight: '600',
                          color: '#ffffff',
                          margin: '0 0 8px 0'
                        }}>
                          Additional Information:
                        </h4>
                        <p style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '0.85rem',
                          color: '#ffffff',
                          margin: '0',
                          lineHeight: '1.5'
                        }}>
                          {request.additionalInfo}
                        </p>
                      </div>
                    )}

                    {request.adminNotes && (
                      <div style={{
                        marginBottom: '15px',
                        padding: '12px',
                        background: 'rgba(255, 255, 255, 0.1)',
                        borderRadius: '8px',
                        border: '1px solid rgba(255, 255, 255, 0.2)'
                      }}>
                        <h4 style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '0.9rem',
                          fontWeight: '600',
                          color: '#ffffff',
                          margin: '0 0 8px 0'
                        }}>
                          Admin Notes:
                        </h4>
                        <p style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '0.85rem',
                          color: '#ffffff',
                          margin: '0',
                          lineHeight: '1.5'
                        }}>
                          {request.adminNotes}
                        </p>
                      </div>
                    )}

                    {request.isProcessed && request.processedByAdminName && (
                      <div style={{
                        fontSize: '0.8rem',
                        color: '#888888',
                        fontFamily: "'Inter', sans-serif"
                      }}>
                        Processed by {request.processedByAdminName} on{' '}
                        {request.processedAt ? new Date(request.processedAt).toLocaleDateString() : 'Unknown date'}
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                {!request.isProcessed && (
                  <div style={{
                    display: 'flex',
                    gap: '12px',
                    justifyContent: 'flex-end'
                  }}>
                    <button
                      onClick={() => handleProcessRequest(request.id!, false)}
                      disabled={isProcessing === request.id}
                      style={{
                        padding: '8px 16px',
                        borderRadius: '6px',
                        border: '1px solid #ef4444',
                        background: 'transparent',
                        color: '#ef4444',
                        fontSize: '0.85rem',
                        fontFamily: "'Inter', sans-serif",
                        cursor: isProcessing === request.id ? 'not-allowed' : 'pointer',
                        opacity: isProcessing === request.id ? 0.6 : 1,
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {isProcessing === request.id ? 'Processing...' : 'Reject'}
                    </button>
                    <button
                      onClick={() => handleProcessRequest(request.id!, true)}
                      disabled={isProcessing === request.id}
                      style={{
                        padding: '8px 16px',
                        borderRadius: '6px',
                        border: '1px solid #10b981',
                        background: 'transparent',
                        color: '#10b981',
                        fontSize: '0.85rem',
                        fontFamily: "'Inter', sans-serif",
                        cursor: isProcessing === request.id ? 'not-allowed' : 'pointer',
                        opacity: isProcessing === request.id ? 0.6 : 1,
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {isProcessing === request.id ? 'Processing...' : 'Approve'}
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </AdminLayout>
  );
};