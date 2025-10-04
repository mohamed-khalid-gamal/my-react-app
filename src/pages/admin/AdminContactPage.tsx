/**
 * Admin Contact Messages Page
 * View and manage contact form submissions
 */

import { useState, useEffect } from 'react';
import { contactApi } from '../../api/contactApi';
import type { ContactMessageDto } from '../../types/api';

export const AdminContactPage: React.FC = () => {
  const [messages, setMessages] = useState<ContactMessageDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessageDto | null>(null);
  const [deleteLoading, setDeleteLoading] = useState<string | null>(null);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      setIsLoading(true);
      
      // Set a timeout to prevent hanging
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Request timeout')), 5000)
      );
      
      const apiPromise = contactApi.getContactMessages({ Page: 1, PageSize: 1000 });
      const response = await Promise.race([apiPromise, timeoutPromise]) as any;
      
      if (response && response.data) {
        setMessages(response.data);
      } else {
        setError('Failed to fetch messages');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch messages');
      setMessages([]); // Show empty list on error
    } finally {
      setIsLoading(false);
    }
  };

  const handleMarkAsRead = async (messageId: string) => {
    try {
      const response = await contactApi.markContactMessageAsRead(messageId);
      if (response) {
        setMessages(messages.map(msg => 
          msg.id === messageId ? { ...msg, isRead: true } : msg
        ));
      }
    } catch (err) {
      console.error('Failed to mark as read:', err);
    }
  };

  const handleDeleteMessage = async (messageId: string) => {
    if (!window.confirm('Are you sure you want to delete this message? This action cannot be undone.')) {
      return;
    }

    setDeleteLoading(messageId);
    try {
      const response = await contactApi.deleteContactMessage(messageId);
      if (response) {
        setMessages(messages.filter(msg => msg.id !== messageId));
        if (selectedMessage?.id === messageId) {
          setSelectedMessage(null);
        }
      } else {
        alert('Failed to delete message');
      }
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to delete message');
    } finally {
      setDeleteLoading(null);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getMessageTypeColor = (type: string) => {
    switch (type) {
      case 'inquiry': return '#3b82f6';
      case 'consultation': return '#10b981';
      case 'complaint': return '#dc2626';
      case 'feedback': return '#8b5cf6';
      default: return '#6b7280';
    }
  };

  const getMessageType = (message: ContactMessageDto): string => {
    // Use subject or a default type since messageType might not exist
    return (message as any).messageType || (message as any).type || 'inquiry';
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f1115 0%, #1a1a1a 100%)',
      color: '#ffffff',
      padding: '120px 20px 60px'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '40px'
        }}>
          <div>
            <h1 style={{
              fontSize: '2.5rem',
              fontWeight: 700,
              color: '#ffffff',
              marginBottom: '10px'
            }}>
              Contact Messages
            </h1>
            <p style={{
              color: '#cccccc',
              fontSize: '1.1rem'
            }}>
              Manage contact form submissions and inquiries
            </p>
          </div>
          
          <button
            onClick={fetchMessages}
            style={{
              background: '#ffffff',
              color: '#0f1115',
              border: 'none',
              borderRadius: '8px',
              padding: '12px 24px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#f0f0f0'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#ffffff'
            }}
          >
            Refresh
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div style={{
            background: 'rgba(220, 38, 38, 0.1)',
            border: '1px solid rgba(220, 38, 38, 0.3)',
            borderRadius: '8px',
            padding: '16px',
            marginBottom: '20px',
            color: '#fca5a5'
          }}>
            <strong>Error:</strong> {error}
          </div>
        )}

        {/* Loading State */}
        {isLoading ? (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '400px',
            fontSize: '1.2rem',
            color: '#ffffff'
          }}>
            Loading messages...
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: selectedMessage ? '1fr 1fr' : '1fr',
            gap: '30px',
            minHeight: '600px'
          }}>
            {/* Messages List */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '12px',
              overflow: 'hidden',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <div style={{
                padding: '20px',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                background: 'rgba(255, 255, 255, 0.1)'
              }}>
                <h3 style={{ margin: 0, color: '#d4af37' }}>
                  Messages ({messages.length})
                </h3>
              </div>

              {messages.length === 0 ? (
                <div style={{
                  padding: '60px 20px',
                  textAlign: 'center',
                  color: '#888888'
                }}>
                  <div style={{ fontSize: '3rem', marginBottom: '20px' }}>📧</div>
                  <h3 style={{ color: '#cccccc', marginBottom: '10px' }}>No Messages</h3>
                  <p>No contact messages have been received yet.</p>
                </div>
              ) : (
                <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      onClick={() => {
                        setSelectedMessage(message);
                        if (!message.isRead && message.id) {
                          handleMarkAsRead(message.id);
                        }
                      }}
                      style={{
                        padding: '20px',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                        cursor: 'pointer',
                        transition: 'background-color 0.2s ease',
                        background: selectedMessage?.id === message.id ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                        opacity: message.isRead ? 0.8 : 1
                      }}
                      onMouseEnter={(e) => {
                        if (selectedMessage?.id !== message.id) {
                          e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.02)'
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (selectedMessage?.id !== message.id) {
                          e.currentTarget.style.backgroundColor = 'transparent'
                        }
                      }}
                    >
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        marginBottom: '8px'
                      }}>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}>
                          <span style={{
                            background: getMessageTypeColor(getMessageType(message)),
                            color: '#ffffff',
                            padding: '2px 8px',
                            borderRadius: '12px',
                            fontSize: '0.75rem',
                            fontWeight: '500',
                            textTransform: 'capitalize'
                          }}>
                            {getMessageType(message)}
                          </span>
                          {!message.isRead && (
                            <span style={{
                              width: '8px',
                              height: '8px',
                              background: '#dc2626',
                              borderRadius: '50%'
                            }} />
                          )}
                        </div>
                        <span style={{
                          fontSize: '0.85rem',
                          color: '#888888'
                        }}>
                          {message.createdAt ? formatDate(message.createdAt) : 'Unknown date'}
                        </span>
                      </div>
                      
                      <h4 style={{
                        margin: '0 0 8px 0',
                        color: '#ffffff',
                        fontSize: '1.1rem',
                        fontWeight: message.isRead ? '500' : '600'
                      }}>
                        {message.fullName}
                      </h4>
                      
                      <p style={{
                        margin: '0 0 8px 0',
                        color: '#cccccc',
                        fontSize: '0.9rem'
                      }}>
                        {message.emailAddress}
                      </p>
                      
                      <p style={{
                        margin: 0,
                        color: '#888888',
                        fontSize: '0.9rem',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap'
                      }}>
                        {message.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Message Details */}
            {selectedMessage && (
              <div style={{
                background: 'rgba(255, 255, 255, 0.05)',
                borderRadius: '12px',
                overflow: 'hidden',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <div style={{
                  padding: '20px',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                  background: 'rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <h3 style={{ margin: 0, color: '#d4af37' }}>Message Details</h3>
                  <button
                    onClick={() => setSelectedMessage(null)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#888888',
                      cursor: 'pointer',
                      fontSize: '1.2rem'
                    }}
                  >
                    ✕
                  </button>
                </div>

                <div style={{ padding: '30px' }}>
                  <div style={{ marginBottom: '20px' }}>
                    <span style={{
                      background: getMessageTypeColor(getMessageType(selectedMessage)),
                      color: '#ffffff',
                      padding: '4px 12px',
                      borderRadius: '16px',
                      fontSize: '0.85rem',
                      fontWeight: '500',
                      textTransform: 'capitalize'
                    }}>
                      {getMessageType(selectedMessage)}
                    </span>
                  </div>

                  <div style={{ marginBottom: '20px' }}>
                    <h4 style={{ color: '#d4af37', marginBottom: '8px' }}>From:</h4>
                    <p style={{ color: '#ffffff', fontSize: '1.1rem', fontWeight: '500', margin: '0 0 4px 0' }}>
                      {selectedMessage.fullName}
                    </p>
                    <p style={{ color: '#cccccc', margin: 0 }}>
                      {selectedMessage.emailAddress}
                    </p>
                    {selectedMessage.phoneNumber && (
                      <p style={{ color: '#cccccc', margin: '4px 0 0 0' }}>
                        📞 {selectedMessage.phoneNumber}
                      </p>
                    )}
                  </div>

                  {selectedMessage.subject && (
                    <div style={{ marginBottom: '20px' }}>
                      <h4 style={{ color: '#d4af37', marginBottom: '8px' }}>Subject:</h4>
                      <p style={{ color: '#ffffff', margin: 0 }}>
                        {selectedMessage.subject}
                      </p>
                    </div>
                  )}

                  <div style={{ marginBottom: '20px' }}>
                    <h4 style={{ color: '#d4af37', marginBottom: '8px' }}>Message:</h4>
                    <div style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      borderRadius: '8px',
                      padding: '16px',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      lineHeight: '1.6',
                      whiteSpace: 'pre-wrap'
                    }}>
                      {selectedMessage.message}
                    </div>
                  </div>

                  <div style={{ marginBottom: '30px' }}>
                    <h4 style={{ color: '#d4af37', marginBottom: '8px' }}>Received:</h4>
                    <p style={{ color: '#888888', margin: 0 }}>
                      {selectedMessage.createdAt ? formatDate(selectedMessage.createdAt) : 'Unknown date'}
                    </p>
                  </div>

                  <div style={{
                    display: 'flex',
                    gap: '12px',
                    paddingTop: '20px',
                    borderTop: '1px solid rgba(255, 255, 255, 0.1)'
                  }}>
                    <button
                      onClick={() => window.open(`mailto:${selectedMessage.emailAddress}`)}
                      style={{
                        background: '#10b981',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '10px 20px',
                        fontSize: '0.9rem',
                        fontWeight: '500',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      📧 Reply via Email
                    </button>
                    
                    <button
                      onClick={() => selectedMessage.id && handleDeleteMessage(selectedMessage.id)}
                      disabled={deleteLoading === selectedMessage.id || !selectedMessage.id}
                      style={{
                        background: '#dc2626',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '10px 20px',
                        fontSize: '0.9rem',
                        fontWeight: '500',
                        cursor: 'pointer',
                        opacity: deleteLoading === selectedMessage.id ? 0.5 : 1,
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {deleteLoading === selectedMessage.id ? '⏳ Deleting...' : '🗑️ Delete'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Statistics */}
        {!isLoading && messages.length > 0 && (
          <div style={{
            marginTop: '40px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px'
          }}>
            <div style={statCardStyle}>
              <h3 style={{ color: '#d4af37', fontSize: '2rem', margin: '0 0 8px 0' }}>
                {messages.length}
              </h3>
              <p style={{ color: '#cccccc', margin: 0 }}>Total Messages</p>
            </div>
            <div style={statCardStyle}>
              <h3 style={{ color: '#dc2626', fontSize: '2rem', margin: '0 0 8px 0' }}>
                {messages.filter(m => !m.isRead).length}
              </h3>
              <p style={{ color: '#cccccc', margin: 0 }}>Unread</p>
            </div>
            <div style={statCardStyle}>
              <h3 style={{ color: '#10b981', fontSize: '2rem', margin: '0 0 8px 0' }}>
                {messages.filter(m => getMessageType(m) === 'inquiry').length}
              </h3>
              <p style={{ color: '#cccccc', margin: 0 }}>Inquiries</p>
            </div>
            <div style={statCardStyle}>
              <h3 style={{ color: '#8b5cf6', fontSize: '2rem', margin: '0 0 8px 0' }}>
                {messages.filter(m => getMessageType(m) === 'consultation').length}
              </h3>
              <p style={{ color: '#cccccc', margin: 0 }}>Consultations</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const statCardStyle: React.CSSProperties = {
  background: 'rgba(255, 255, 255, 0.05)',
  borderRadius: '12px',
  padding: '24px',
  textAlign: 'center',
  border: '1px solid rgba(255, 255, 255, 0.1)'
};
