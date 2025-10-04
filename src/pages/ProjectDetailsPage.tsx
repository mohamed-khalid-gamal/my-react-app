/**
 * Public Project Details Page
 * Beautiful showcase page for individual projects
 */

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { projectsApi } from '../api/projectsApi';
import { useParallax } from '../hooks/useParallax';
import type { ProjectDto } from '../types/api';

export const ProjectDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<ProjectDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedMedia, setSelectedMedia] = useState<{ type: 'image' | 'video', url: string } | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Parallax effects
  const heroRef = useParallax(0.5) as React.RefObject<HTMLDivElement>;
  const contentRef = useParallax(0.2) as React.RefObject<HTMLDivElement>;

  useEffect(() => {
    if (id) {
      loadProject();
    }
  }, [id]);

  const loadProject = async () => {
    if (!id) return;
    
    try {
      setIsLoading(true);
      setError(null);
      const projectData = await projectsApi.getProject(id);
      setProject(projectData);
    } catch (err) {
      console.error('Failed to load project:', err);
      setError('Project not found or failed to load');
    } finally {
      setIsLoading(false);
    }
  };

  const getImageUrl = (imageId: string) => {
    return projectsApi.getProjectImageUrl(imageId);
  };

  const getVideoUrl = (videoId: string) => {
    return projectsApi.getProjectVideoUrl(videoId);
  };

  const openMediaModal = (type: 'image' | 'video', url: string) => {
    setSelectedMedia({ type, url });
  };

  const closeMediaModal = () => {
    setSelectedMedia(null);
  };

  const nextImage = () => {
    if (project?.images && project.images.length > 0) {
      setCurrentImageIndex((prev) => (prev + 1) % project.images!.length);
    }
  };

  const prevImage = () => {
    if (project?.images && project.images.length > 0) {
      setCurrentImageIndex((prev) => (prev - 1 + project.images!.length) % project.images!.length);
    }
  };

  if (isLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 50%, #0f0f0f 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#d4af37'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '50px',
            height: '50px',
            border: '3px solid rgba(212, 175, 55, 0.3)',
            borderTop: '3px solid #d4af37',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 1rem'
          }} />
          <p>Loading project...</p>
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 50%, #0f0f0f 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#ffffff',
        textAlign: 'center',
        padding: '2rem'
      }}>
        <div>
          <h1 style={{ color: '#d4af37', marginBottom: '1rem' }}>Project Not Found</h1>
          <p style={{ marginBottom: '2rem', color: '#b0b0b0' }}>
            {error || 'The project you are looking for does not exist.'}
          </p>
          <button
            onClick={() => navigate('/projects')}
            style={{
              background: 'linear-gradient(135deg, #d4af37, #b8941f)',
              color: '#0f0f0f',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(212, 175, 55, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            Back to Projects
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 50%, #0f0f0f 100%)',
      color: '#ffffff'
    }}>
      {/* Hero Section */}
      <div 
        ref={heroRef}
        style={{
          position: 'relative',
          height: '70vh',
          backgroundImage: project.images && project.images.length > 0 
            ? `url(${getImageUrl(project.images[currentImageIndex].id!)}`
            : 'linear-gradient(135deg, #1a1a1a, #2a2a2a)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {/* Overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.6)',
          backdropFilter: 'blur(2px)'
        }} />

        {/* Hero Content */}
        <div style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          maxWidth: '800px',
          padding: '0 2rem'
        }}>
          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: 'bold',
            background: 'linear-gradient(135deg, #d4af37 0%, #f4e4a1 50%, #d4af37 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '1rem',
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.5)'
          }}>
            {project.name}
          </h1>
          
          {project.description && (
            <p style={{
              fontSize: '1.2rem',
              color: '#e0e0e0',
              lineHeight: '1.6',
              marginBottom: '2rem',
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.7)'
            }}>
              {project.description}
            </p>
          )}

          {/* Project Info */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '2rem',
            flexWrap: 'wrap',
            marginTop: '2rem'
          }}>
            {project.client && (
              <div style={{
                background: 'rgba(212, 175, 55, 0.1)',
                backdropFilter: 'blur(10px)',
                padding: '0.75rem 1.5rem',
                borderRadius: '25px',
                border: '1px solid rgba(212, 175, 55, 0.3)'
              }}>
                <span style={{ color: '#d4af37', fontWeight: '600' }}>Client: </span>
                <span style={{ color: '#ffffff' }}>{project.client}</span>
              </div>
            )}
            
            {project.projectArea && (
              <div style={{
                background: 'rgba(212, 175, 55, 0.1)',
                backdropFilter: 'blur(10px)',
                padding: '0.75rem 1.5rem',
                borderRadius: '25px',
                border: '1px solid rgba(212, 175, 55, 0.3)'
              }}>
                <span style={{ color: '#d4af37', fontWeight: '600' }}>Area: </span>
                <span style={{ color: '#ffffff' }}>{project.projectArea} m²</span>
              </div>
            )}
          </div>
        </div>

        {/* Image Navigation */}
        {project.images && project.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              style={{
                position: 'absolute',
                left: '2rem',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(212, 175, 55, 0.2)',
                border: '1px solid rgba(212, 175, 55, 0.5)',
                borderRadius: '50%',
                width: '50px',
                height: '50px',
                color: '#d4af37',
                fontSize: '1.5rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                zIndex: 3
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(212, 175, 55, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(212, 175, 55, 0.2)';
              }}
            >
              ‹
            </button>
            
            <button
              onClick={nextImage}
              style={{
                position: 'absolute',
                right: '2rem',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(212, 175, 55, 0.2)',
                border: '1px solid rgba(212, 175, 55, 0.5)',
                borderRadius: '50%',
                width: '50px',
                height: '50px',
                color: '#d4af37',
                fontSize: '1.5rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                zIndex: 3
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(212, 175, 55, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(212, 175, 55, 0.2)';
              }}
            >
              ›
            </button>
          </>
        )}
      </div>

      {/* Content Section */}
      <div ref={contentRef} style={{ padding: '4rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {/* Project Details */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            marginBottom: '4rem'
          }}>
            {project.startDate && (
              <div style={{
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(10px)',
                borderRadius: '15px',
                padding: '2rem',
                border: '1px solid rgba(212, 175, 55, 0.2)'
              }}>
                <h3 style={{ color: '#d4af37', marginBottom: '1rem' }}>Start Date</h3>
                <p style={{ fontSize: '1.1rem' }}>
                  {new Date(project.startDate).toLocaleDateString()}
                </p>
              </div>
            )}

            {project.endDate && (
              <div style={{
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(10px)',
                borderRadius: '15px',
                padding: '2rem',
                border: '1px solid rgba(212, 175, 55, 0.2)'
              }}>
                <h3 style={{ color: '#d4af37', marginBottom: '1rem' }}>End Date</h3>
                <p style={{ fontSize: '1.1rem' }}>
                  {new Date(project.endDate).toLocaleDateString()}
                </p>
              </div>
            )}

            {project.googleMapsUrl && (
              <div style={{
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(10px)',
                borderRadius: '15px',
                padding: '2rem',
                border: '1px solid rgba(212, 175, 55, 0.2)'
              }}>
                <h3 style={{ color: '#d4af37', marginBottom: '1rem' }}>Location</h3>
                <a
                  href={project.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: '#d4af37',
                    textDecoration: 'none',
                    fontSize: '1.1rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.textDecoration = 'underline';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.textDecoration = 'none';
                  }}
                >
                  View on Google Maps 🗺️
                </a>
              </div>
            )}
          </div>

          {/* Media Gallery */}
          {((project.images && project.images.length > 0) || (project.videos && project.videos.length > 0)) && (
            <div style={{ marginBottom: '4rem' }}>
              <h2 style={{
                fontSize: '2.5rem',
                fontWeight: 'bold',
                background: 'linear-gradient(135deg, #d4af37 0%, #f4e4a1 50%, #d4af37 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginBottom: '2rem',
                textAlign: 'center'
              }}>
                Project Gallery
              </h2>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '1.5rem'
              }}>
                {/* Images */}
                {project.images?.map((image, index) => (
                  <div
                    key={image.id}
                    style={{
                      position: 'relative',
                      height: '250px',
                      borderRadius: '15px',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onClick={() => openMediaModal('image', getImageUrl(image.id!))}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.3)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <img
                      src={getImageUrl(image.id!)}
                      alt={`${project.name} - Image ${index + 1}`}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: 'rgba(0, 0, 0, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      opacity: 0,
                      transition: 'opacity 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.opacity = '1';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = '0';
                    }}
                    >
                      <span style={{
                        color: '#ffffff',
                        fontSize: '2rem'
                      }}>
                        🔍
                      </span>
                    </div>
                  </div>
                ))}

                {/* Videos */}
                {project.videos?.map((video, index) => (
                  <div
                    key={video.id}
                    style={{
                      position: 'relative',
                      height: '250px',
                      borderRadius: '15px',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      background: 'rgba(255, 255, 255, 0.05)'
                    }}
                    onClick={() => openMediaModal('video', getVideoUrl(video.id!))}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.3)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <video
                      src={getVideoUrl(video.id!)}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                      muted
                    />
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: 'rgba(0, 0, 0, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <span style={{
                        color: '#d4af37',
                        fontSize: '3rem'
                      }}>
                        ▶️
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Back to Projects Button */}
          <div style={{ textAlign: 'center' }}>
            <button
              onClick={() => navigate('/projects')}
              style={{
                background: 'linear-gradient(135deg, #d4af37, #b8941f)',
                color: '#0f0f0f',
                border: 'none',
                padding: '15px 30px',
                borderRadius: '25px',
                fontSize: '1.1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 10px 25px rgba(212, 175, 55, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              ← Back to All Projects
            </button>
          </div>
        </div>
      </div>

      {/* Media Modal */}
      {selectedMedia && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '2rem'
          }}
          onClick={closeMediaModal}
        >
          <div style={{ position: 'relative', maxWidth: '90vw', maxHeight: '90vh' }}>
            {selectedMedia.type === 'image' ? (
              <img
                src={selectedMedia.url}
                alt="Project media"
                style={{
                  maxWidth: '100%',
                  maxHeight: '100%',
                  objectFit: 'contain'
                }}
              />
            ) : (
              <video
                src={selectedMedia.url}
                controls
                autoPlay
                style={{
                  maxWidth: '100%',
                  maxHeight: '100%',
                  objectFit: 'contain'
                }}
              />
            )}
            
            <button
              onClick={closeMediaModal}
              style={{
                position: 'absolute',
                top: '-10px',
                right: '-10px',
                background: 'rgba(212, 175, 55, 0.9)',
                color: '#0f0f0f',
                border: 'none',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                fontSize: '1.5rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              ×
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};
