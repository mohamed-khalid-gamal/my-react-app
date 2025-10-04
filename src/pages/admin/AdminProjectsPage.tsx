/**
 * Admin Projects Page
 * List, search, and manage projects
 */

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useNotifications } from '../../components/NotificationSystem';
import { useActivityTracking } from '../../context/ActivityLogger';
import { AdminLayout } from '../../components/AdminLayout';
import { projectsApi } from '../../api/projectsApi';
import { environment } from '../../config/env';
import type { ProjectSummaryDto, ProjectQueryParams } from '../../types/api';
import { ProjectStatus } from '../../types/api';

export const AdminProjectsPage: React.FC = () => {
  const { success, error: showError } = useNotifications();
  const activityTracking = useActivityTracking();
  const [projects, setProjects] = useState<ProjectSummaryDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | ''>('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [deleteLoading, setDeleteLoading] = useState<string | null>(null);

  const pageSize = 12;

  const fetchProjects = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const filter: ProjectQueryParams = {
        SearchTerm: searchTerm || undefined,
        Status: statusFilter || undefined,
        Page: currentPage,
        PageSize: pageSize,
        IsPublished: undefined // Show all projects in admin
      };

      console.log('🔍 Fetching projects with filter:', filter);
      console.log('🔍 API Base URL:', environment.apiBaseUrl);
      console.log('🔍 Projects endpoint:', environment.endpoints.projects.base);

      // Track API call
      const startTime = Date.now();
      const response = await projectsApi.getProjectsSummary(filter);
      const duration = Date.now() - startTime;
      
      activityTracking.trackAPICall('/Projects/summary', 'GET', true, duration);
      console.log('✅ Projects API response:', response);
      
      // The API client returns the data directly
      if (response && response.data) {
        console.log('📊 Projects data:', response.data);
        setProjects(response.data);
        setTotalPages(response.totalPages || 1);
        setTotalCount(response.totalCount || response.data.length);
      } else if (Array.isArray(response)) {
        // Handle case where response is directly an array
        console.log('📊 Projects array:', response);
        setProjects(response);
        setTotalPages(1);
        setTotalCount(response.length);
      } else {
        console.error('❌ Unexpected response format:', response);
        setError('Failed to fetch projects - unexpected response format');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch projects';
      setError(errorMessage);
      setProjects([]); // Show empty list on error
      
      // Track failed API call
      activityTracking.trackAPICall('/Projects/summary', 'GET', false, undefined, errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Track page view
    activityTracking.trackPageView('admin_projects');
    fetchProjects();
  }, [currentPage, searchTerm, statusFilter]);

  const handleDelete = async (projectId: string) => {
    if (!window.confirm('Are you sure you want to delete this project? This action cannot be undone.')) {
      return;
    }

    setDeleteLoading(projectId);
    try {
      await projectsApi.deleteProject(projectId);
      setProjects(prev => prev.filter(p => p.id !== projectId));
      setTotalCount(prev => prev - 1);
      success('Project deleted successfully');
      
      // Track successful deletion
      activityTracking.trackCRUDOperation('delete', 'project', projectId, true);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      showError('Failed to delete project', errorMessage);
      
      // Track failed deletion
      activityTracking.trackCRUDOperation('delete', 'project', projectId, false, { error: errorMessage });
    } finally {
      setDeleteLoading(null);
    }
  };

  const handleToggleFeatured = async (projectId: string) => {
    try {
      await projectsApi.toggleFeatured(projectId);
      setProjects(prev => prev.map(p => 
        p.id === projectId ? { ...p, isFeatured: !p.isFeatured } : p
      ));
      success('Featured status updated successfully');
    } catch (err) {
      showError('Failed to toggle featured status', err instanceof Error ? err.message : 'Unknown error');
    }
  };

  const getStatusColor = (status: string | undefined) => {
    switch (status) {
      case 'Current': return '#10b981';
      case 'Future': return '#f59e0b';
      case 'Past': return '#6b7280';
      default: return '#6b7280';
    }
  };

  const getStatusText = (status: string | undefined) => {
    switch (status) {
      case 'Current': return 'Current';
      case 'Future': return 'Future';
      case 'Past': return 'Past';
      default: return 'Unknown';
    }
  };

  return (
    <AdminLayout 
      title="Manage Projects"
      subtitle={`${totalCount} projects total`}
    >
      <div style={{ color: '#ffffff' }}>
        {/* Header Actions */}
        <div style={{
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          marginBottom: '30px',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <Link
            to="/admin/projects/new"
            style={{
              background: '#ffffff',
              color: '#000000',
              textDecoration: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontWeight: '600',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#f0f0f0';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#ffffff';
            }}
          >
            + New Project
          </Link>
        </div>

        {/* Filters */}
        <div style={{
          display: 'flex',
          gap: '20px',
          marginBottom: '30px',
          flexWrap: 'wrap',
          alignItems: 'center'
        }}>
          <div style={{ flex: '1', minWidth: '300px' }}>
            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '8px',
                color: '#ffffff',
                fontSize: '16px'
              }}
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as ProjectStatus | '')}
            style={{
              padding: '12px 16px',
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '8px',
              color: '#ffffff',
              fontSize: '16px',
              minWidth: '150px'
            }}
          >
            <option value="" style={{ background: '#1a1a1a', color: '#ffffff' }}>All Status</option>
            <option value={ProjectStatus.Current} style={{ background: '#1a1a1a', color: '#ffffff' }}>Current</option>
            <option value={ProjectStatus.Future} style={{ background: '#1a1a1a', color: '#ffffff' }}>Future</option>
            <option value={ProjectStatus.Past} style={{ background: '#1a1a1a', color: '#ffffff' }}>Past</option>
          </select>
        </div>

        {/* Error Message */}
        {error && (
          <div style={{
            background: 'rgba(220, 38, 38, 0.1)',
            border: '1px solid rgba(220, 38, 38, 0.3)',
            borderRadius: '8px',
            padding: '12px',
            marginBottom: '20px',
            color: '#fca5a5',
            fontSize: '14px'
          }}>
            {error}
          </div>
        )}

        {/* Loading State */}
        {isLoading ? (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '200px'
          }}>
            <div style={{ color: '#d4af37', fontSize: '18px' }}>Loading projects...</div>
          </div>
        ) : (
          <>
            {/* Projects Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
              gap: '20px',
              marginBottom: '40px'
            }}>
              {projects.map((project) => (
                <div
                  key={project.id}
                  style={{
                    background: 'var(--black-800)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.25rem',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    transition: 'all var(--transition-base)',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-gold)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                  }}
                >
                  {/* Project Image */}
                  {project.mainImage?.imageUrl && (
                    <div style={{
                      width: '100%',
                      height: '200px',
                      backgroundImage: `url(${project.mainImage.imageUrl})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      borderRadius: '10px',
                      marginBottom: '15px'
                    }} />
                  )}

                  {/* Project Info */}
                  <div style={{ marginBottom: '15px' }}>
                    <Link
                      to={`/admin/projects/${project.id || ''}`}
                      style={{
                        textDecoration: 'none',
                        color: 'inherit'
                      }}
                    >
                      <h3 style={{
                        fontSize: '1.2rem',
                        fontWeight: '600',
                        color: '#ffffff',
                        marginBottom: '8px',
                        lineHeight: '1.3',
                        cursor: 'pointer',
                        transition: 'color 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = '#ffffff';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = '#ffffff';
                      }}
                      >
                        {project.name}
                      </h3>
                    </Link>
                    <p style={{
                      color: 'var(--white-70)',
                      fontSize: '0.9rem',
                      lineHeight: '1.4',
                      marginBottom: '10px',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}>
                      {project.name || 'No description available'}
                    </p>
                    <div style={{
                      display: 'flex',
                      gap: '10px',
                      marginBottom: '10px',
                      flexWrap: 'wrap'
                    }}>
                      <span style={{
                        background: getStatusColor(project.status),
                        color: '#ffffff',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '0.8rem',
                        fontWeight: '500'
                      }}>
                        {getStatusText(project.status)}
                      </span>
                      {project.isFeatured && (
                        <span style={{
                          background: '#f59e0b',
                          color: '#ffffff',
                          padding: '4px 8px',
                          borderRadius: '4px',
                          fontSize: '0.8rem',
                          fontWeight: '500'
                        }}>
                          ⭐ Featured
                        </span>
                      )}
                    </div>
                    {project.location && (
                      <p style={{
                        color: '#888888',
                        fontSize: '0.8rem',
                        margin: '0'
                      }}>
                        📍 {project.location}
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div style={{
                    display: 'flex',
                    gap: '10px',
                    flexWrap: 'wrap'
                  }}>
                    <Link
                      to={`/admin/projects/${project.id || ''}/edit`}
                      style={{
                        background: 'rgba(255, 255, 255, 0.2)',
                        color: '#ffffff',
                        textDecoration: 'none',
                        padding: '8px 16px',
                        borderRadius: '6px',
                        fontSize: '0.9rem',
                        fontWeight: '500',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                      }}
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => project.id && handleToggleFeatured(project.id)}
                      style={{
                        background: project.isFeatured ? 'rgba(245, 158, 11, 0.2)' : 'rgba(107, 114, 128, 0.2)',
                        color: project.isFeatured ? '#f59e0b' : '#9ca3af',
                        border: 'none',
                        padding: '8px 16px',
                        borderRadius: '6px',
                        fontSize: '0.9rem',
                        fontWeight: '500',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {project.isFeatured ? 'Unfeature' : 'Feature'}
                    </button>
                    <button
                      onClick={() => project.id && handleDelete(project.id)}
                      disabled={deleteLoading === project.id}
                      style={{
                        background: 'rgba(220, 38, 38, 0.2)',
                        color: '#fca5a5',
                        border: 'none',
                        padding: '8px 16px',
                        borderRadius: '6px',
                        fontSize: '0.9rem',
                        fontWeight: '500',
                        cursor: deleteLoading === project.id ? 'not-allowed' : 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {deleteLoading === project.id ? 'Deleting...' : 'Delete'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '10px'
              }}>
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  style={{
                    background: currentPage === 1 ? 'rgba(107, 114, 128, 0.2)' : 'rgba(255, 255, 255, 0.2)',
                    color: currentPage === 1 ? '#6b7280' : '#ffffff',
                    border: 'none',
                    padding: '10px 16px',
                    borderRadius: '6px',
                    cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                    fontSize: '0.9rem'
                  }}
                >
                  Previous
                </button>
                
                <span style={{
                  color: '#cccccc',
                  fontSize: '0.9rem',
                  padding: '0 20px'
                }}>
                  Page {currentPage} of {totalPages}
                </span>
                
                <button
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  style={{
                    background: currentPage === totalPages ? 'rgba(107, 114, 128, 0.2)' : 'rgba(255, 255, 255, 0.2)',
                    color: currentPage === totalPages ? '#6b7280' : '#ffffff',
                    border: 'none',
                    padding: '10px 16px',
                    borderRadius: '6px',
                    cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                    fontSize: '0.9rem'
                  }}
                >
                  Next
                </button>
              </div>
            )}

            {/* Empty State */}
            {projects.length === 0 && !isLoading && (
              <div style={{
                textAlign: 'center',
                padding: '60px 20px',
                color: '#888888'
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '20px' }}>📁</div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>No projects found</h3>
                <p>Try adjusting your search or filters, or create a new project.</p>
              </div>
            )}
          </>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminProjectsPage;
