import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useParallax } from '../hooks/useParallax'
import { projectsApi } from '../api/projectsApi'
import type { ProjectSummaryDto } from '../types/api'
import { ProjectStatus } from '../types/api'
import { config } from '../config/env'

export function ProjectsNew() {
  const navigate = useNavigate()
  const [activeFilter, setActiveFilter] = useState('all')
  const [projects, setProjects] = useState<ProjectSummaryDto[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const heroRef = useParallax(0.1)
  const projectsRef = useParallax(0.15)

  useEffect(() => {
    // Scroll reveal observer
    const observerOptions = {
      threshold: 0.5,
      rootMargin: '0px 0px -200px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed')
        }
      })
    }, observerOptions)

    // Observe all scroll reveal elements
    const scrollElements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-scale, .scroll-rotate')
    scrollElements.forEach((el) => observer.observe(el))

    return () => {
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setIsLoading(true)
        
        // Set a timeout to prevent hanging
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Request timeout')), 2000)
        )
        
        const apiPromise = projectsApi.getProjectsSummary({
          IsPublished: true,
          PageSize: 50
        })
        
        const response = await Promise.race([apiPromise, timeoutPromise]) as any
        
        if (response.ok && response.data) {
          setProjects(response.data.data)
        } else {
          // Use mock data if API fails
          setError('Using demo data - backend not connected')
          setProjects([])
        }
      } catch (err) {
        // Use mock data on error
        console.warn('API call failed, using demo mode:', err)
        setError('Demo mode - backend not connected')
        setProjects([])
      } finally {
        setIsLoading(false)
      }
    }

    fetchProjects()
  }, [])

  // Get unique property types for filtering
  const categories = [
    { id: 'all', name: 'All Projects', count: projects.length },
    ...Array.from(new Set(projects.map(p => p.propertyType).filter(Boolean)))
      .map(type => ({
        id: type!,
        name: type!,
        count: projects.filter(p => p.propertyType === type).length
      }))
  ]

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.propertyType === activeFilter)

  const getStatusText = (status: ProjectStatus) => {
    switch (status) {
      case ProjectStatus.Current: return 'Current'
      case ProjectStatus.Future: return 'Future'
      case ProjectStatus.Past: return 'Completed'
      default: return 'Unknown'
    }
  }

  const getStatusColor = (status: ProjectStatus) => {
    switch (status) {
      case ProjectStatus.Current: return '#10b981'
      case ProjectStatus.Future: return '#f59e0b'
      case ProjectStatus.Past: return '#6b7280'
      default: return '#6b7280'
    }
  }

  const getImageUrl = (project: ProjectSummaryDto) => {
    if (project.mainImage?.id) {
      return projectsApi.getProjectImageUrl(project.mainImage.id)
    }
    return '/projects/default-project.jpg'
  }

  if (isLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f1115 0%, #1a1a1a 100%)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <div style={{ color: '#d4af37', fontSize: '18px' }}>Loading projects...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f1115 0%, #1a1a1a 100%)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px'
      }}>
        <div style={{ textAlign: 'center', color: '#ffffff' }}>
          <h2 style={{ color: '#ef4444', marginBottom: '20px' }}>Error Loading Projects</h2>
          <p style={{ color: '#cccccc', marginBottom: '20px' }}>{error}</p>
          <button
            onClick={() => window.location.reload()}
            style={{
              background: '#d4af37',
              color: '#000000',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f1115 0%, #1a1a1a 100%)',
      color: '#ffffff'
    }}>
      {/* Hero Section */}
      <section 
        ref={heroRef}
        style={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, rgba(0, 0, 0, 0.8) 100%)',
          backgroundImage: 'url(/hero.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.6)'
        }} />
        
        <div style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          maxWidth: '800px',
          padding: '0 20px'
        }}>
          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: 700,
            color: '#d4af37',
            marginBottom: '20px',
            fontFamily: 'var(--font-serif)',
            textShadow: '0 0 20px rgba(212, 175, 55, 0.5)'
          }}>
            Our Projects
          </h1>
          <p style={{
            fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
            color: '#ffffff',
            lineHeight: 1.6,
            marginBottom: '30px'
          }}>
            Discover our portfolio of innovative construction and infrastructure projects that shape the future
          </p>
        </div>
      </section>

      {/* Projects Section */}
      <section 
        ref={projectsRef}
        style={{
          padding: '80px 20px',
          maxWidth: '1400px',
          margin: '0 auto'
        }}
      >
        {/* Filter Tabs */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '15px',
          marginBottom: '60px'
        }}>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              style={{
                padding: '12px 24px',
                background: activeFilter === category.id 
                  ? '#d4af37' 
                  : 'rgba(255, 255, 255, 0.1)',
                color: activeFilter === category.id 
                  ? '#000000' 
                  : '#ffffff',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                borderRadius: '25px',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                backdropFilter: 'blur(10px)'
              }}
              onMouseEnter={(e) => {
                if (activeFilter !== category.id) {
                  e.currentTarget.style.background = 'rgba(212, 175, 55, 0.2)'
                }
              }}
              onMouseLeave={(e) => {
                if (activeFilter !== category.id) {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'
                }
              }}
            >
              {category.name} ({category.count})
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '30px',
          marginBottom: '60px'
        }}>
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="scroll-scale"
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(10px)',
                borderRadius: '20px',
                overflow: 'hidden',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)'
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
              onClick={() => navigate(`/projects/${project.id}`)}
            >
              {/* Project Image */}
              <div style={{
                width: '100%',
                height: '250px',
                backgroundImage: `url(${getImageUrl(project)})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                position: 'relative'
              }}>
                <div style={{
                  position: 'absolute',
                  top: '15px',
                  right: '15px',
                  background: getStatusColor(project.status as unknown as ProjectStatus),
                  color: '#ffffff',
                  padding: '6px 12px',
                  borderRadius: '15px',
                  fontSize: '12px',
                  fontWeight: 600
                }}>
                  {getStatusText(project.status as unknown as ProjectStatus)}
                </div>
                {project.isFeatured && (
                  <div style={{
                    position: 'absolute',
                    top: '15px',
                    left: '15px',
                    background: '#f59e0b',
                    color: '#ffffff',
                    padding: '6px 12px',
                    borderRadius: '15px',
                    fontSize: '12px',
                    fontWeight: 600
                  }}>
                    ⭐ Featured
                  </div>
                )}
              </div>

              {/* Project Info */}
              <div style={{ padding: '25px' }}>
                <h3 style={{
                  fontSize: '1.4rem',
                  fontWeight: 600,
                  color: '#ffffff',
                  marginBottom: '10px',
                  lineHeight: 1.3
                }}>
                  {project.name}
                </h3>
                
                <p style={{
                  color: '#cccccc',
                  fontSize: '0.9rem',
                  lineHeight: 1.5,
                  marginBottom: '15px',
                  display: '-webkit-box',
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden'
                }}>
                  {project.name || 'No description available'}
                </p>

                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '10px',
                  marginBottom: '20px'
                }}>
                  {project.location && (
                    <div style={{
                      background: 'rgba(212, 175, 55, 0.1)',
                      color: '#d4af37',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '0.8rem'
                    }}>
                      📍 {project.location}
                    </div>
                  )}
                  {project.location && (
                    <div style={{
                      background: 'rgba(107, 114, 128, 0.1)',
                      color: '#9ca3af',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '0.8rem'
                    }}>
                      📍 {project.location}
                    </div>
                  )}
                  {project.propertyType && (
                    <div style={{
                      background: 'rgba(59, 130, 246, 0.1)',
                      color: '#60a5fa',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '0.8rem'
                    }}>
                      🏗️ {project.propertyType}
                    </div>
                  )}
                </div>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div style={{
                    color: '#d4af37',
                    fontSize: '0.9rem',
                    fontWeight: 600
                  }}>
                    View Details →
                  </div>
                  {project.propertyType && (
                    <div style={{
                      color: '#cccccc',
                      fontSize: '0.8rem'
                    }}>
                      {project.propertyType}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
            color: '#888888'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '20px' }}>📁</div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>No projects found</h3>
            <p>Try selecting a different category or check back later for new projects.</p>
          </div>
        )}
      </section>


      <style>{`
        .scroll-reveal {
          opacity: 0;
          transform: translateY(80px);
          transition: all 2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          transition-delay: 0.3s;
        }
        
        .scroll-reveal.revealed {
          opacity: 1;
          transform: translateY(0);
        }
        
        .scroll-reveal-left {
          opacity: 0;
          transform: translateX(-80px);
          transition: all 2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          transition-delay: 0.3s;
        }
        
        .scroll-reveal-left.revealed {
          opacity: 1;
          transform: translateX(0);
        }
        
        .scroll-reveal-right {
          opacity: 0;
          transform: translateX(80px);
          transition: all 2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          transition-delay: 0.3s;
        }
        
        .scroll-reveal-right.revealed {
          opacity: 1;
          transform: translateX(0);
        }
        
        .scroll-scale {
          opacity: 0;
          transform: scale(0.7);
          transition: all 2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          transition-delay: 0.3s;
        }
        
        .scroll-scale.revealed {
          opacity: 1;
          transform: scale(1);
        }
        
        .scroll-rotate {
          opacity: 0;
          transform: rotate(-8deg) translateY(50px);
          transition: all 2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          transition-delay: 0.3s;
        }
        
        .scroll-rotate.revealed {
          opacity: 1;
          transform: rotate(0deg) translateY(0);
        }
      `}</style>
    </div>
  )
}
