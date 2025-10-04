/**
 * Media Files Management Page
 * Manage uploaded images and videos
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/auth/AuthProvider';
import { useNotifications } from '../../components/NotificationSystem';
import { AdminLayout } from '../../components/AdminLayout';

interface MediaFile {
  id: string;
  fileName: string;
  fileSize: number;
  fileType: string;
  category: 'image' | 'video' | 'document';
  webUrl: string;
  createdAt: string;
  projectId?: string;
}

interface MediaStats {
  totalFiles: number;
  totalSize: number;
  imageCount: number;
  videoCount: number;
  documentCount: number;
  imageSize: number;
  videoSize: number;
  documentSize: number;
}

export const MediaPage: React.FC = () => {
  const { user } = useAuth();
  const { success, error } = useNotifications();
  const navigate = useNavigate();
  
  const [files, setFiles] = useState<MediaFile[]>([]);
  const [stats, setStats] = useState<MediaStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const fetchMediaData = async () => {
    try {
      setLoading(true);
      setIsRefreshing(true);
      
      // Simulate API call - replace with actual API when available
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock data - replace with actual API call
      const mockFiles: MediaFile[] = [
        {
          id: '1',
          fileName: 'project-hero-1.jpg',
          fileSize: 2048576,
          fileType: 'image/jpeg',
          category: 'image',
          webUrl: '/uploads/images/project-hero-1.jpg',
          createdAt: '2024-01-15T10:30:00Z',
          projectId: 'project-1'
        },
        {
          id: '2',
          fileName: 'project-tour-1.mp4',
          fileSize: 15728640,
          fileType: 'video/mp4',
          category: 'video',
          webUrl: '/uploads/videos/project-tour-1.mp4',
          createdAt: '2024-01-14T15:45:00Z',
          projectId: 'project-1'
        },
        {
          id: '3',
          fileName: 'project-gallery-2.jpg',
          fileSize: 1536000,
          fileType: 'image/jpeg',
          category: 'image',
          webUrl: '/uploads/images/project-gallery-2.jpg',
          createdAt: '2024-01-13T09:20:00Z',
          projectId: 'project-2'
        }
      ];

      const mockStats: MediaStats = {
        totalFiles: mockFiles.length,
        totalSize: mockFiles.reduce((sum, file) => sum + file.fileSize, 0),
        imageCount: mockFiles.filter(f => f.category === 'image').length,
        videoCount: mockFiles.filter(f => f.category === 'video').length,
        documentCount: mockFiles.filter(f => f.category === 'document').length,
        imageSize: mockFiles.filter(f => f.category === 'image').reduce((sum, file) => sum + file.fileSize, 0),
        videoSize: mockFiles.filter(f => f.category === 'video').reduce((sum, file) => sum + file.fileSize, 0),
        documentSize: mockFiles.filter(f => f.category === 'document').reduce((sum, file) => sum + file.fileSize, 0)
      };

      setFiles(mockFiles);
      setStats(mockStats);
      
    } catch (err) {
      console.error('Failed to fetch media data:', err);
      error('Failed to load media files');
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchMediaData();
  }, []);

  const formatBytes = (bytes: number, decimals = 2): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  };

  const getCategoryIcon = (category: string): string => {
    switch (category) {
      case 'image': return '🖼️';
      case 'video': return '🎥';
      case 'document': return '📄';
      default: return '📁';
    }
  };

  const filteredFiles = selectedCategory === 'all' 
    ? files 
    : files.filter(file => file.category === selectedCategory);

  const handleViewFile = (file: MediaFile) => {
    if (file.category === 'video') {
      // Navigate to video player page
      const encodedUrl = encodeURIComponent(file.webUrl);
      navigate(`/admin/video/${encodedUrl}`);
    } else {
      // For images and documents, open in new tab
      window.open(file.webUrl, '_blank');
    }
  };

  const handleDeleteFile = async (file: MediaFile) => {
    if (!window.confirm(`Are you sure you want to delete "${file.fileName}"?`)) {
      return;
    }

    try {
      // Simulate API call - replace with actual API when available
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setFiles(prev => prev.filter(f => f.id !== file.id));
      success(`File "${file.fileName}" deleted successfully`);
      
      // Refresh stats
      fetchMediaData();
    } catch (err) {
      console.error('Failed to delete file:', err);
      error('Failed to delete file');
    }
  };

  if (loading) {
    return (
      <AdminLayout title="Media Files" subtitle="Manage uploaded images and videos">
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
              border: '3px solid rgba(255, 255, 255, 0.3)',
              borderTop: '3px solid #ffffff',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              margin: '0 auto 20px'
            }}></div>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '1rem',
              color: '#cccccc'
            }}>
              Loading media files...
            </p>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="Media Files" subtitle="Manage uploaded images and videos">
      <div style={{ color: '#ffffff' }}>
        {/* Header Actions */}
        <div style={{
          marginBottom: '30px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <h2 style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '1.5rem',
              fontWeight: '600',
              margin: '0 0 5px 0'
            }}>
              Media Overview
            </h2>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.9rem',
              color: '#cccccc',
              margin: '0'
            }}>
              Manage your uploaded images, videos, and documents
            </p>
          </div>
          <button
            onClick={fetchMediaData}
            disabled={isRefreshing}
            style={{
              background: isRefreshing ? 'var(--black-600)' : 'var(--gradient-primary)',
              color: isRefreshing ? 'var(--white-50)' : '#000000',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              padding: '10px 20px',
              fontSize: '0.85rem',
              fontWeight: '600',
              cursor: isRefreshing ? 'not-allowed' : 'pointer',
              transition: 'all var(--transition-base)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: "'Inter', sans-serif"
            }}
          >
            <span style={{
              animation: isRefreshing ? 'spin 1s linear infinite' : 'none',
              display: 'inline-block'
            }}>
              🔄
            </span>
            {isRefreshing ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>

        {/* Media Stats */}
        {stats && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px',
            marginBottom: '40px'
          }}>
            <div style={{
              background: 'var(--black-800)',
              borderRadius: '12px',
              padding: '20px',
              border: '1px solid rgba(255, 255, 255, 0.15)'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '15px'
              }}>
                <div style={{ fontSize: '1.5rem', marginRight: '10px' }}>📁</div>
                <h3 style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '1rem',
                  fontWeight: '600',
                  margin: '0',
                  color: '#ffffff'
                }}>
                  Total Files
                </h3>
              </div>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '1.5rem',
                fontWeight: '600',
                color: '#ffffff',
                marginBottom: '5px'
              }}>
                {stats.totalFiles}
              </div>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.8rem',
                color: '#cccccc'
              }}>
                {formatBytes(stats.totalSize)} total
              </div>
            </div>

            <div style={{
              background: 'var(--black-800)',
              borderRadius: '12px',
              padding: '20px',
              border: '1px solid rgba(255, 255, 255, 0.15)'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '15px'
              }}>
                <div style={{ fontSize: '1.5rem', marginRight: '10px' }}>🖼️</div>
                <h3 style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '1rem',
                  fontWeight: '600',
                  margin: '0',
                  color: '#ffffff'
                }}>
                  Images
                </h3>
              </div>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '1.5rem',
                fontWeight: '600',
                color: '#3b82f6',
                marginBottom: '5px'
              }}>
                {stats.imageCount}
              </div>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.8rem',
                color: '#cccccc'
              }}>
                {formatBytes(stats.imageSize)}
              </div>
            </div>

            <div style={{
              background: 'var(--black-800)',
              borderRadius: '12px',
              padding: '20px',
              border: '1px solid rgba(255, 255, 255, 0.15)'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '15px'
              }}>
                <div style={{ fontSize: '1.5rem', marginRight: '10px' }}>🎥</div>
                <h3 style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '1rem',
                  fontWeight: '600',
                  margin: '0',
                  color: '#ffffff'
                }}>
                  Videos
                </h3>
              </div>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '1.5rem',
                fontWeight: '600',
                color: '#10b981',
                marginBottom: '5px'
              }}>
                {stats.videoCount}
              </div>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.8rem',
                color: '#cccccc'
              }}>
                {formatBytes(stats.videoSize)}
              </div>
            </div>

            <div style={{
              background: 'var(--black-800)',
              borderRadius: '12px',
              padding: '20px',
              border: '1px solid rgba(255, 255, 255, 0.15)'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '15px'
              }}>
                <div style={{ fontSize: '1.5rem', marginRight: '10px' }}>📄</div>
                <h3 style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '1rem',
                  fontWeight: '600',
                  margin: '0',
                  color: '#ffffff'
                }}>
                  Documents
                </h3>
              </div>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '1.5rem',
                fontWeight: '600',
                color: '#f59e0b',
                marginBottom: '5px'
              }}>
                {stats.documentCount}
              </div>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.8rem',
                color: '#cccccc'
              }}>
                {formatBytes(stats.documentSize)}
              </div>
            </div>
          </div>
        )}

        {/* Files List */}
        <div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '20px'
          }}>
            <h3 style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '1.2rem',
              fontWeight: '600',
              margin: '0',
              color: '#ffffff'
            }}>
              Files ({filteredFiles.length})
            </h3>
            
            <div style={{ display: 'flex', gap: '10px' }}>
              {['all', 'image', 'video', 'document'].map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '6px',
                    border: '1px solid',
                    borderColor: selectedCategory === category ? '#ffffff' : 'rgba(255, 255, 255, 0.2)',
                    background: selectedCategory === category ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                    color: selectedCategory === category ? '#ffffff' : '#ffffff',
                    fontSize: '0.8rem',
                    fontFamily: "'Inter', sans-serif",
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    textTransform: 'capitalize'
                  }}
                >
                  {getCategoryIcon(category)} {category}
                </button>
              ))}
            </div>
          </div>

          <div style={{
            background: 'var(--black-800)',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            overflow: 'hidden'
          }}>
            {filteredFiles.length === 0 ? (
              <div style={{
                textAlign: 'center',
                padding: '40px 20px',
                color: '#cccccc'
              }}>
                <div style={{ fontSize: '2rem', marginBottom: '15px' }}>📁</div>
                <p style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.9rem'
                }}>
                  No files found in this category
                </p>
              </div>
            ) : (
              <div>
                {filteredFiles.map((file, index) => (
                  <div
                    key={file.id}
                    style={{
                      padding: '15px 20px',
                      borderBottom: index < filteredFiles.length - 1 ? '1px solid rgba(255, 255, 255, 0.1)' : 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                      <div style={{ fontSize: '1.2rem' }}>
                        {getCategoryIcon(file.category)}
                      </div>
                      <div>
                        <div style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '0.9rem',
                          fontWeight: '500',
                          color: '#ffffff',
                          marginBottom: '3px'
                        }}>
                          {file.fileName}
                        </div>
                        <div style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '0.8rem',
                          color: '#cccccc'
                        }}>
                          {file.category} • {formatBytes(file.fileSize)} • {new Date(file.createdAt).toLocaleDateString()}
                          {file.projectId && ` • Project: ${file.projectId}`}
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button
                        style={{
                          padding: '6px 12px',
                          borderRadius: '6px',
                          border: '1px solid rgba(255, 255, 255, 0.2)',
                          background: 'transparent',
                          color: '#ffffff',
                          fontSize: '0.8rem',
                          fontFamily: "'Inter', sans-serif",
                          cursor: 'pointer',
                          transition: 'all 0.2s ease'
                        }}
                        onClick={() => handleViewFile(file)}
                      >
                        {file.category === 'video' ? '🎥 Play' : '👁️ View'}
                      </button>
                      <button
                        onClick={() => handleDeleteFile(file)}
                        style={{
                          padding: '6px 12px',
                          borderRadius: '6px',
                          border: '1px solid #ef4444',
                          background: 'transparent',
                          color: '#ef4444',
                          fontSize: '0.8rem',
                          fontFamily: "'Inter', sans-serif",
                          cursor: 'pointer',
                          transition: 'all 0.2s ease'
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </AdminLayout>
  );
};