/**
 * Admin Project Details Page
 * View and manage individual project details
 */

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useNotifications } from '../../components/NotificationSystem';
import { ProjectForm } from '../../components/ProjectForm';
import { projectsApi } from '../../api/projectsApi';
import type { ProjectDto } from '../../types/api';

export const AdminProjectDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { success, error: showError } = useNotifications();
  
  const [project, setProject] = useState<ProjectDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      loadProject();
    }
  }, [id]);

  const loadProject = async () => {
    if (!id) return;
    
    try {
      setIsLoading(true);
      const projectData = await projectsApi.getProject(id);
      setProject(projectData);
    } catch (err) {
      showError('Failed to load project', err instanceof Error ? err.message : 'Unknown error');
      navigate('/admin/projects');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditSuccess = (updatedProject: ProjectDto) => {
    setProject(updatedProject);
    setIsEditing(false);
    success('Project updated successfully');
  };

  const handleDelete = async () => {
    if (!project || !window.confirm('Are you sure you want to delete this project? This action cannot be undone.')) {
      return;
    }

    try {
      if (project.id) {
        await projectsApi.deleteProject(project.id);
      }
      success('Project deleted successfully');
      navigate('/admin/projects');
    } catch (err) {
      showError('Failed to delete project', err instanceof Error ? err.message : 'Unknown error');
    }
  };

  const handleToggleFeatured = async () => {
    if (!project) return;

    try {
      if (project.id) {
        await projectsApi.toggleFeatured(project.id);
      }
      setProject(prev => prev ? { ...prev, isFeatured: !prev.isFeatured } : null);
      success(`Project ${project.isFeatured ? 'removed from' : 'added to'} featured projects`);
    } catch (err) {
      showError('Failed to toggle featured status', err instanceof Error ? err.message : 'Unknown error');
    }
  };

  const getImageUrl = (imageId: string) => {
    return projectsApi.getProjectImageUrl(imageId);
  };

  const getVideoUrl = (videoId: string) => {
    return projectsApi.getProjectVideoUrl(videoId);
  };

  if (isLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f1115 0%, #1a1a1a 100%)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        color: '#ffffff'
      }}>
        <div>Loading project...</div>
      </div>
    );
  }

  if (!project) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f1115 0%, #1a1a1a 100%)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        color: '#ffffff'
      }}>
        <div>Project not found</div>
      </div>
    );
  }

  if (isEditing) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f1115 0%, #1a1a1a 100%)',
        color: '#ffffff',
        padding: '40px 20px'
      }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ marginBottom: '30px' }}>
            <Link
              to="/admin/projects"
              style={{
                color: '#d4af37',
                textDecoration: 'none',
                fontSize: '14px',
                fontWeight: '500'
              }}
            >
              ← Back to Projects
            </Link>
          </div>
          
          <ProjectForm
            projectId={project.id}
            onSuccess={handleEditSuccess}
            onCancel={() => setIsEditing(false)}
          />
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f1115 0%, #1a1a1a 100%)',
      color: '#ffffff',
      padding: '40px 20px'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: '30px',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <div>
            <Link
              to="/admin/projects"
              style={{
                color: '#d4af37',
                textDecoration: 'none',
                fontSize: '14px',
                fontWeight: '500',
                marginBottom: '10px',
                display: 'block'
              }}
            >
              ← Back to Projects
            </Link>
            
            <h1 style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              color: '#d4af37',
              marginBottom: '10px',
              fontFamily: 'var(--font-serif)'
            }}>
              {project.name}
            </h1>
            
            <div style={{ display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'wrap' }}>
              <span style={{
                padding: '4px 12px',
                borderRadius: '12px',
                background: project.isPublished ? 'rgba(16, 185, 129, 0.2)' : 'rgba(156, 163, 175, 0.2)',
                color: project.isPublished ? '#10b981' : '#9ca3af',
                fontSize: '12px',
                fontWeight: '600'
              }}>
                {project.isPublished ? 'Published' : 'Draft'}
              </span>
              
              {project.isFeatured && (
                <span style={{
                  padding: '4px 12px',
                  borderRadius: '12px',
                  background: 'rgba(245, 158, 11, 0.2)',
                  color: '#f59e0b',
                  fontSize: '12px',
                  fontWeight: '600'
                }}>
                  Featured
                </span>
              )}
              
              <span style={{
                padding: '4px 12px',
                borderRadius: '12px',
                background: 'rgba(59, 130, 246, 0.2)',
                color: '#3b82f6',
                fontSize: '12px',
                fontWeight: '600'
              }}>
                {project.status}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setIsEditing(true)}
              style={{
                padding: '10px 20px',
                borderRadius: '8px',
                border: 'none',
                background: '#d4af37',
                color: '#0f1115',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#b8941f';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#d4af37';
              }}
            >
              Edit Project
            </button>
            
            <button
              onClick={handleToggleFeatured}
              style={{
                padding: '10px 20px',
                borderRadius: '8px',
                border: '1px solid #f59e0b',
                background: project.isFeatured ? '#f59e0b' : 'transparent',
                color: project.isFeatured ? '#0f1115' : '#f59e0b',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              {project.isFeatured ? 'Remove Featured' : 'Make Featured'}
            </button>
            
            <button
              onClick={handleDelete}
              style={{
                padding: '10px 20px',
                borderRadius: '8px',
                border: '1px solid #ef4444',
                background: 'transparent',
                color: '#ef4444',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#ef4444';
                e.currentTarget.style.color = '#ffffff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = '#ef4444';
              }}
            >
              Delete Project
            </button>
          </div>
        </div>

        {/* Project Details */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginBottom: '40px' }}>
          {/* Left Column */}
          <div>
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(10px)',
              borderRadius: '15px',
              padding: '25px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              marginBottom: '20px'
            }}>
              <h3 style={{ color: '#d4af37', marginBottom: '20px', fontSize: '1.3rem' }}>Project Information</h3>
              
              <div style={{ display: 'grid', gap: '15px' }}>
                <div>
                  <label style={{ color: '#cccccc', fontSize: '14px', display: 'block', marginBottom: '5px' }}>Client</label>
                  <div style={{ color: '#ffffff', fontSize: '16px' }}>{project.client}</div>
                </div>
                
                <div>
                  <label style={{ color: '#cccccc', fontSize: '14px', display: 'block', marginBottom: '5px' }}>Area</label>
                  <div style={{ color: '#ffffff', fontSize: '16px' }}>{project.projectArea || 'N/A'}</div>
                </div>
                
                {project.location && (
                  <div>
                    <label style={{ color: '#cccccc', fontSize: '14px', display: 'block', marginBottom: '5px' }}>Location</label>
                    <div style={{ color: '#ffffff', fontSize: '16px' }}>{project.location}</div>
                  </div>
                )}
                
                {project.propertyType && (
                  <div>
                    <label style={{ color: '#cccccc', fontSize: '14px', display: 'block', marginBottom: '5px' }}>Property Type</label>
                    <div style={{ color: '#ffffff', fontSize: '16px' }}>{project.propertyType}</div>
                  </div>
                )}
                
                {false && (
                  <div>
                    <label style={{ color: '#cccccc', fontSize: '14px', display: 'block', marginBottom: '5px' }}>Completion</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{
                        flex: 1,
                        height: '8px',
                        background: 'rgba(255, 255, 255, 0.1)',
                        borderRadius: '4px',
                        overflow: 'hidden'
                      }}>
                        <div style={{
                          width: `0%`,
                          height: '100%',
                          background: 'linear-gradient(90deg, #d4af37, #f59e0b)',
                          borderRadius: '4px'
                        }} />
                      </div>
                      <span style={{ color: '#ffffff', fontSize: '14px', fontWeight: '600' }}>
                        0%
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Timeline */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(10px)',
              borderRadius: '15px',
              padding: '25px',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <h3 style={{ color: '#d4af37', marginBottom: '20px', fontSize: '1.3rem' }}>Timeline</h3>
              
              <div style={{ display: 'grid', gap: '15px' }}>
                <div>
                  <label style={{ color: '#cccccc', fontSize: '14px', display: 'block', marginBottom: '5px' }}>Start Date</label>
                  <div style={{ color: '#ffffff', fontSize: '16px' }}>
                    {project.startDate ? new Date(project.startDate).toLocaleDateString() : 'Not set'}
                  </div>
                </div>
                
                <div>
                  <label style={{ color: '#cccccc', fontSize: '14px', display: 'block', marginBottom: '5px' }}>End Date</label>
                  <div style={{ color: '#ffffff', fontSize: '16px' }}>
                    {project.endDate ? new Date(project.endDate).toLocaleDateString() : 'Not set'}
                  </div>
                </div>
                
                {project.googleMapsUrl && (
                  <div>
                    <label style={{ color: '#cccccc', fontSize: '14px', display: 'block', marginBottom: '5px' }}>Location</label>
                    <a
                      href={project.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: '#d4af37',
                        textDecoration: 'none',
                        fontSize: '16px'
                      }}
                    >
                      View on Google Maps →
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Description */}
          <div>
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(10px)',
              borderRadius: '15px',
              padding: '25px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              height: 'fit-content'
            }}>
              <h3 style={{ color: '#d4af37', marginBottom: '20px', fontSize: '1.3rem' }}>Description</h3>
              <p style={{
                color: '#ffffff',
                fontSize: '16px',
                lineHeight: '1.6',
                whiteSpace: 'pre-wrap'
              }}>
                {project.description}
              </p>
            </div>
          </div>
        </div>

        {/* Media Section */}
        {((project.images && project.images.length > 0) || (project.videos && project.videos.length > 0)) && (
          <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(10px)',
            borderRadius: '15px',
            padding: '25px',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            <h3 style={{ color: '#d4af37', marginBottom: '20px', fontSize: '1.3rem' }}>Project Media</h3>
            
            {/* Images */}
            {project.images && project.images.length > 0 && (
              <div style={{ marginBottom: '30px' }}>
                <h4 style={{ color: '#ffffff', marginBottom: '15px', fontSize: '1.1rem' }}>Images</h4>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                  gap: '15px'
                }}>
                  {project.images.map((image) => (
                    <div
                      key={image.id}
                      style={{
                        position: 'relative',
                        aspectRatio: '16/9',
                        borderRadius: '8px',
                        overflow: 'hidden',
                        cursor: 'pointer',
                        transition: 'transform 0.2s ease'
                      }}
                      onClick={() => image.id && setSelectedImage(getImageUrl(image.id))}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.05)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    >
                      <img
                        src={image.id ? getImageUrl(image.id) : ''}
                        alt={`Project image ${image.id}`}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover'
                        }}
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Videos */}
            {project.videos && project.videos.length > 0 && (
              <div>
                <h4 style={{ color: '#ffffff', marginBottom: '15px', fontSize: '1.1rem' }}>Videos</h4>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                  gap: '15px'
                }}>
                  {project.videos.map((video) => (
                    <div
                      key={video.id}
                      style={{
                        position: 'relative',
                        aspectRatio: '16/9',
                        borderRadius: '8px',
                        overflow: 'hidden',
                        background: 'rgba(0, 0, 0, 0.3)'
                      }}
                    >
                      <video
                        src={video.id ? getVideoUrl(video.id) : ''}
                        controls
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover'
                        }}
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0, 0, 0, 0.9)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
            cursor: 'pointer'
          }}
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Project image"
            style={{
              maxWidth: '90%',
              maxHeight: '90%',
              objectFit: 'contain'
            }}
          />
        </div>
      )}
    </div>
  );
};
