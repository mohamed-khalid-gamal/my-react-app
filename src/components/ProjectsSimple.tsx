import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { projectsApi } from '../api/projectsApi';
import type { ProjectSummaryDto } from '../types/api';

export function ProjectsSimple() {
  const [projects, setProjects] = useState<ProjectSummaryDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'current' | 'past' | 'future'>('all');
  
  // Mobile detection
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    // Mobile detection
    const checkScreenSize = () => {
      const width = window.innerWidth
      setIsMobile(width < 768)
      setIsTablet(width >= 768 && width < 1024)
    }
    
    checkScreenSize()
    window.addEventListener('resize', checkScreenSize)
    
    fetchProjects();
    
    return () => {
      window.removeEventListener('resize', checkScreenSize)
    }
  }, []);

  const fetchProjects = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      console.log('🔄 Fetching real projects from backend...');
      
      // Get published projects only for public view
      const response = await projectsApi.getProjects({ 
        Page: 1, 
        PageSize: 100, 
        IsPublished: true 
      });
      
      let projectsData: ProjectSummaryDto[] = [];
      if (response.data && Array.isArray(response.data)) {
        projectsData = response.data;
      } else if (Array.isArray(response)) {
        projectsData = response;
      }
      
      console.log('📊 Real Projects loaded:', projectsData.length, 'projects');
      setProjects(projectsData);
      
    } catch (err) {
      console.error('❌ Failed to fetch projects:', err);
      setError(err instanceof Error ? err.message : 'Failed to load projects');
    } finally {
      setIsLoading(false);
    }
  };

  const filteredProjects = projects.filter(project => {
    if (filter === 'all') return true;
    return project.status?.toLowerCase() === filter;
  });

  const getProjectImageUrl = (project: ProjectSummaryDto) => {
    try {
      if (project.mainImage && project.mainImage.id) {
        return projectsApi.getProjectImageUrl(project.mainImage.id);
      }
    } catch (error) {
      console.warn('Error getting project image URL:', error);
    }
    // Return a professional gradient fallback
    return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI1MCIgdmlld0JveD0iMCAwIDQwMCAyNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjUwIiBmaWxsPSJ1cmwoI2dyYWRpZW50KSIvPgo8ZGVmcz4KPGJ5aW5lYXJHcmFkaWVudCBpZD0iZ3JhZGllbnQiIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjEwMCUiPgo8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjRDRBRjM3IiBzdG9wLW9wYWNpdHk9IjAuMyIvPgo8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNCODg2MEIiIHN0b3Atb3BhY2l0eT0iMC4xIi8+CjwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPHN2Zz4K';
  };

  if (isLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f1115 0%, #1a1a1a 100%)',
        color: '#ffffff',
        padding: '120px 20px 60px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '15px',
          fontSize: '1.2rem'
        }}>
          <div style={{
            width: '20px',
            height: '20px',
            border: '2px solid #d4af37',
            borderTop: '2px solid transparent',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
          Loading Projects...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f1115 0%, #1a1a1a 100%)',
        color: '#ffffff',
        padding: '120px 20px 60px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{
          padding: '30px',
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          borderRadius: '12px',
          textAlign: 'center',
          maxWidth: '500px'
        }}>
          <h2 style={{ color: '#ef4444', marginBottom: '15px' }}>Failed to Load Projects</h2>
          <p style={{ color: '#fca5a5', marginBottom: '20px' }}>{error}</p>
          <button
            onClick={fetchProjects}
            style={{
              padding: '10px 20px',
              background: '#d4af37',
              color: '#0f1115',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: '600'
            }}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f1115 0%, #1a1a1a 100%)',
      color: '#ffffff',
      padding: isMobile ? '100px 15px 40px' : isTablet ? '110px 20px 50px' : '120px 20px 60px'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: isMobile ? '40px' : isTablet ? '50px' : '60px' }}>
          <h1 style={{
            fontSize: isMobile ? '2.2rem' : isTablet ? '3rem' : 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: 700,
            color: '#D4AF37',
            marginBottom: isMobile ? '15px' : '20px',
            fontFamily: "'Cinzel', serif"
          }}>
            Our Projects
          </h1>
          <p style={{
            fontSize: isMobile ? '1rem' : isTablet ? '1.1rem' : '1.2rem',
            color: '#cccccc',
            maxWidth: isMobile ? '100%' : '600px',
            margin: '0 auto 40px',
            lineHeight: '1.6',
            padding: isMobile ? '0 10px' : '0'
          }}>
            Discover our exceptional construction and engineering projects that showcase innovation, quality, and excellence across the Middle East.
          </p>
          
          {/* Project Count */}
          <div style={{
            display: 'inline-block',
            padding: isMobile ? '10px 20px' : '12px 24px',
            background: 'rgba(212, 175, 55, 0.1)',
            border: '1px solid rgba(212, 175, 55, 0.3)',
            borderRadius: '25px',
            color: '#d4af37',
            fontSize: isMobile ? '0.9rem' : '1rem',
            fontWeight: '600'
          }}>
            {projects.length} Projects Available
          </div>
        </div>

        {/* Filter Buttons */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: isMobile ? '10px' : '15px',
          marginBottom: isMobile ? '30px' : isTablet ? '40px' : '50px',
          flexWrap: 'wrap',
          padding: isMobile ? '0 10px' : '0'
        }}>
          {[
            { key: 'all', label: 'All Projects' },
            { key: 'current', label: 'Current' },
            { key: 'past', label: 'Completed' },
            { key: 'future', label: 'Upcoming' }
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setFilter(key as any)}
              style={{
                padding: isMobile ? '10px 16px' : '12px 24px',
                borderRadius: '25px',
                border: filter === key ? '2px solid #d4af37' : '1px solid rgba(255, 255, 255, 0.2)',
                background: filter === key ? 'rgba(212, 175, 55, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                color: filter === key ? '#d4af37' : '#ffffff',
                cursor: 'pointer',
                fontSize: isMobile ? '12px' : '14px',
                fontWeight: '500',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                if (filter !== key && !isMobile) {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                }
              }}
              onMouseLeave={(e) => {
                if (filter !== key && !isMobile) {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                }
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(auto-fit, minmax(300px, 1fr))' : 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: isMobile ? '20px' : isTablet ? '25px' : '30px',
            marginBottom: isMobile ? '40px' : isTablet ? '50px' : '60px',
            padding: isMobile ? '0 10px' : '0'
          }}>
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '15px',
                  overflow: 'hidden',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {/* Project Image */}
                <div style={{
                  height: isMobile ? '200px' : isTablet ? '220px' : '250px',
                  background: `linear-gradient(45deg, rgba(212, 175, 55, 0.2), rgba(212, 175, 55, 0.1)), url(${getProjectImageUrl(project)})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {/* Status Badge */}
                  <div style={{
                    position: 'absolute',
                    top: isMobile ? '10px' : '15px',
                    right: isMobile ? '10px' : '15px',
                    padding: isMobile ? '4px 8px' : '6px 12px',
                    borderRadius: '20px',
                    background: project.status === 'Current' ? 'rgba(16, 185, 129, 0.9)' : 
                               project.status === 'Past' ? 'rgba(59, 130, 246, 0.9)' : 
                               'rgba(245, 158, 11, 0.9)',
                    color: '#ffffff',
                    fontSize: isMobile ? '10px' : '12px',
                    fontWeight: '600',
                    backdropFilter: 'blur(10px)'
                  }}>
                    {project.status}
                  </div>

                  {/* Featured Badge */}
                  {project.isFeatured && (
                    <div style={{
                      position: 'absolute',
                      top: isMobile ? '10px' : '15px',
                      left: isMobile ? '10px' : '15px',
                      padding: isMobile ? '4px 8px' : '6px 12px',
                      borderRadius: '20px',
                      background: 'rgba(212, 175, 55, 0.9)',
                      color: '#0f1115',
                      fontSize: isMobile ? '10px' : '12px',
                      fontWeight: '600',
                      backdropFilter: 'blur(10px)'
                    }}>
                      ⭐ Featured
                    </div>
                  )}
                </div>

                {/* Project Info */}
                <div style={{ padding: isMobile ? '20px' : '25px' }}>
                  <h3 style={{
                    fontSize: isMobile ? '1.2rem' : isTablet ? '1.3rem' : '1.4rem',
                    fontWeight: '600',
                    color: '#ffffff',
                    marginBottom: isMobile ? '10px' : '12px',
                    lineHeight: '1.3'
                  }}>
                    {project.name}
                  </h3>
                  
                  {project.name && (
                    <p style={{
                      color: '#cccccc',
                      fontSize: isMobile ? '0.9rem' : '0.95rem',
                      lineHeight: '1.5',
                      marginBottom: isMobile ? '12px' : '15px',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}>
                      {project.name}
                    </p>
                  )}

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                    gap: isMobile ? '10px' : '15px',
                    marginBottom: isMobile ? '12px' : '15px'
                  }}>
                    {project.location && (
                      <div>
                        <div style={{ color: '#888888', fontSize: isMobile ? '0.8rem' : '0.85rem', marginBottom: '4px' }}>Location</div>
                        <div style={{ color: '#ffffff', fontSize: isMobile ? '0.9rem' : '0.95rem', fontWeight: '500' }}>{project.location}</div>
                      </div>
                    )}
                    {project.propertyType && (
                      <div>
                        <div style={{ color: '#888888', fontSize: isMobile ? '0.8rem' : '0.85rem', marginBottom: '4px' }}>Type</div>
                        <div style={{ color: '#ffffff', fontSize: isMobile ? '0.9rem' : '0.95rem', fontWeight: '500' }}>{project.propertyType}</div>
                      </div>
                    )}
                  </div>

                  {/* View Details Button */}
                  <Link
                    to={`/projects/${project.id}`}
                    style={{
                      display: 'inline-block',
                      width: '100%',
                      padding: isMobile ? '10px' : '12px',
                      background: 'linear-gradient(135deg, #d4af37, #b8941f)',
                      color: '#0f1115',
                      textDecoration: 'none',
                      borderRadius: '8px',
                      textAlign: 'center',
                      fontSize: isMobile ? '13px' : '14px',
                      fontWeight: '600',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      if (!isMobile) {
                        e.currentTarget.style.background = 'linear-gradient(135deg, #b8941f, #9a7a1a)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isMobile) {
                        e.currentTarget.style.background = 'linear-gradient(135deg, #d4af37, #b8941f)';
                      }
                    }}
                  >
                    View Project Details →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{
            textAlign: 'center',
            padding: isMobile ? '40px 20px' : '60px 20px',
            color: '#888888'
          }}>
            <h3 style={{ 
              marginBottom: '15px', 
              color: '#cccccc',
              fontSize: isMobile ? '1.2rem' : '1.4rem'
            }}>
              {filter === 'all' ? 'No Projects Available' : `No ${filter} Projects Found`}
            </h3>
            <p style={{
              fontSize: isMobile ? '0.9rem' : '1rem'
            }}>
              {filter === 'all' 
                ? 'Projects will appear here once they are published.' 
                : `Try selecting a different filter to view other projects.`
              }
            </p>
          </div>
        )}
      </div>

      {/* Add CSS animation for loading spinner */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

