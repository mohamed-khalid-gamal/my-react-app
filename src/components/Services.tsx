import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useParallax } from '../hooks/useParallax'
import { projectsApi } from '../api/projectsApi'
import type { ProjectSummaryDto } from '../types/api'

export function Services() {
  const [activeService, setActiveService] = useState(0)
  const [hoveredService, setHoveredService] = useState<number | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [featuredProjects, setFeaturedProjects] = useState<ProjectSummaryDto[]>([])
  const [isLoadingProjects, setIsLoadingProjects] = useState(true)

  const heroRef = useParallax(0.1)
  const servicesRef = useParallax(0.15)
  const projectsRef = useParallax(0.2)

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

  const services = [
    {
      id: 1,
      title: "Residential Construction",
      description: "Complete residential projects from luxury homes to affordable housing developments",
      image: "/services/residential.jpg",
      features: ["Custom Home Design", "Multi-Family Housing", "Luxury Residences", "Affordable Housing"],
      projects: "150+ Completed",
      icon: "🏠"
    },
    {
      id: 2,
      title: "Government & Educational Buildings",
      description: "Specialized construction for government facilities, schools, and educational institutions",
      image: "/services/government.jpg", 
      features: ["Government Facilities", "Educational Buildings", "Public Infrastructure", "Institutional Projects"],
      projects: "75+ Completed",
      icon: "🏛️"
    },
    {
      id: 3,
      title: "Mechanical Works",
      description: "Comprehensive mechanical systems for industrial and commercial projects",
      image: "/services/mechanical.jpg",
      features: ["HVAC Systems", "Industrial Equipment", "Power Plant Systems", "Mechanical Infrastructure"],
      projects: "200+ Completed",
      icon: "⚙️"
    },
    {
      id: 4,
      title: "Electrical Works",
      description: "Advanced electrical installations from low voltage to high voltage systems",
      image: "/services/electrical.jpg",
      features: ["Medium/Low Voltage", "Electrical Substations", "Power Distribution", "Smart Grid Systems"],
      projects: "120+ Completed",
      icon: "⚡"
    },
    {
      id: 5,
      title: "Marine Works",
      description: "Specialized marine construction including port development and dredging operations",
      image: "/services/marine.jpg",
      features: ["Port Dredging", "Marine Infrastructure", "Waterway Construction", "Coastal Development"],
      projects: "50+ Completed",
      icon: "🚢"
    },
    {
      id: 6,
      title: "Road Construction",
      description: "Complete road construction and infrastructure development services",
      image: "/services/roads.jpg",
      features: ["Highway Construction", "Urban Roads", "Bridge Construction", "Traffic Management"],
      projects: "300+ Completed",
      icon: "🛣️"
    },
    {
      id: 7,
      title: "Canal & Waterway Construction",
      description: "Specialized water infrastructure including canals, waterways, and irrigation systems",
      image: "/services/canals.jpg",
      features: ["Canal Lining", "Waterway Construction", "Irrigation Systems", "Flood Control"],
      projects: "80+ Completed",
      icon: "🌊"
    },
    {
      id: 8,
      title: "Infrastructure Development",
      description: "Large-scale infrastructure projects including utilities and public works",
      image: "/services/infrastructure.jpg",
      features: ["Public Utilities", "Infrastructure Planning", "Urban Development", "Sustainable Solutions"],
      projects: "100+ Completed",
      icon: "🏗️"
    }
  ]

  useEffect(() => {
    setIsVisible(true)
    loadFeaturedProjects()
  }, [])

  const loadFeaturedProjects = async () => {
    try {
      setIsLoadingProjects(true)
      console.log('🔍 Loading featured projects...')
      const response = await projectsApi.getProjectSummary({ 
        PageSize: 3,
        IsFeatured: true,
        IsPublished: true
      })
      console.log('📊 Featured projects response:', response)
      console.log('📊 Featured projects data:', response.data)
      
      if (response.data && response.data.length > 0) {
        console.log('✅ Found', response.data.length, 'featured projects')
        setFeaturedProjects(response.data)
      } else {
        console.log('⚠️ No featured projects found, trying to load any published projects...')
        // Fallback: load any published projects if no featured ones
        const fallbackResponse = await projectsApi.getProjectSummary({ 
          PageSize: 3,
          IsPublished: true
        })
        console.log('📊 Fallback projects data:', fallbackResponse.data)
        setFeaturedProjects(fallbackResponse.data || [])
      }
    } catch (error) {
      console.error('❌ Failed to load featured projects:', error)
    } finally {
      setIsLoadingProjects(false)
    }
  }

  const getProjectImageUrl = (project: ProjectSummaryDto) => {
    if (project.mainImage?.id) {
      const imageUrl = projectsApi.getProjectImageUrl(project.mainImage.id)
      console.log('🖼️ Generated image URL for project:', project.name, imageUrl)
      return imageUrl
    }
    console.log('🖼️ No images found for project:', project.name)
    return '/placeholder-project.jpg'
  }

  return (
    <div style={{ background: '#0f1115', color: '#ffffff', minHeight: '100vh' }}>
      <style>
        {`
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
        `}
      </style>
      {/* Hero Section */}
      <section 
        ref={heroRef as React.RefObject<HTMLElement>}
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          backgroundImage: 'url(/about.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          paddingTop: 'var(--nav-height)'
        }}
      >
        {/* Subtle radial glow for elegance */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 50%, rgba(255,230,100,0.15) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />
        
        <div style={{ textAlign: 'center', maxWidth: '900px', padding: '0 2rem', position: 'relative', zIndex: 1 }}>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '1rem',
            letterSpacing: '0.2em',
            marginBottom: '1rem',
            color: '#D4AF37',
            textShadow: '0 2px 8px rgba(0,0,0,0.6)'
          }}>
            COMPREHENSIVE SOLUTIONS
          </p>
          <h1 style={{
            fontFamily: "'Cinzel', serif",
            fontSize: '4.5rem',
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: '2rem',
            color: '#ffffff',
            textShadow: '0 4px 20px rgba(0,0,0,0.8), 0 2px 10px rgba(0,0,0,0.6)'
          }}>
            OUR SERVICES
          </h1>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '1.3rem',
            lineHeight: 1.6,
            maxWidth: '700px',
            margin: '0 auto',
            color: '#ffffff',
            textShadow: '0 2px 10px rgba(0,0,0,0.7)'
          }}>
            From residential construction to large-scale infrastructure projects, we deliver excellence across all sectors of the construction industry.
          </p>
        </div>
      </section>

      {/* Services Grid Section */}
      <section 
        ref={servicesRef as React.RefObject<HTMLElement>}
        style={{
          padding: '5rem 2rem',
          background: '#ffffff',
          position: 'relative',
          color: '#0f1115'
        }}
      >
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{
              fontFamily: "'Cinzel', serif",
              fontSize: '3.5rem',
              fontWeight: 700,
              marginBottom: '2rem',
              color: '#0f1115',
              background: 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              What We Build
            </h2>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.2rem',
              color: '#555555',
              maxWidth: '800px',
              margin: '0 auto',
              lineHeight: 1.8
            }}>
              Our diverse portfolio spans across multiple sectors, delivering innovative solutions and exceptional quality in every project we undertake.
            </p>
          </div>

          {/* Interactive Services Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '2rem',
            marginBottom: '2rem'
          }}>
            {services.map((service, index) => (
              <div
                key={service.id}
                className="scroll-scale"
                style={{
                  background: '#ffffff',
                  borderRadius: '4px',
                  border: '1px solid rgba(212, 175, 55, 0.2)',
                  padding: '2rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  transform: hoveredService === index ? 'translateY(-4px) scale(1.02)' : 'translateY(0)',
                  opacity: isVisible ? 1 : 0,
                  animationDelay: `${index * 0.1}s`,
                  boxShadow: hoveredService === index 
                    ? '0 8px 30px rgba(0, 0, 0, 0.12)' 
                    : '0 4px 20px rgba(0, 0, 0, 0.08)'
                }}
                onMouseEnter={() => setHoveredService(index)}
                onMouseLeave={() => setHoveredService(null)}
                onClick={() => setActiveService(index)}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '1rem'
                }}>
                  <div style={{
                    fontSize: '2.5rem',
                    marginRight: '1rem',
                    filter: 'grayscale(100%) brightness(0.8) drop-shadow(0 0 10px rgba(255,255,255,0.3))'
                  }}>
                    {service.icon}
                  </div>
                  <h3 style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: '1.5rem',
                    fontWeight: 600,
                    color: '#0f1115',
                    background: 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    margin: 0
                  }}>
                    {service.title}
                  </h3>
                </div>

                <p style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '1rem',
                  color: '#555555',
                  lineHeight: 1.6,
                  marginBottom: '1rem'
                }}>
                  {service.description}
                </p>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '1rem'
                }}>
                  <span style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.9rem',
                    color: '#D4AF37',
                    fontWeight: 600
                  }}>
                    {service.projects}
                  </span>
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: activeService === index ? '#D4AF37' : 'rgba(212, 175, 55, 0.3)',
                    transition: 'all 0.3s ease'
                  }} />
                </div>

                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.5rem'
                }}>
                  {service.features.map((feature, featureIndex) => (
                    <span
                      key={featureIndex}
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.8rem',
                        padding: '0.4rem 0.8rem',
                        background: 'rgba(255,255,255,0.1)',
                        borderRadius: '20px',
                        color: 'rgba(255,255,255,0.9)',
                        border: '1px solid rgba(255,255,255,0.2)'
                      }}
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Project Showcase */}
      <section 
        ref={projectsRef as React.RefObject<HTMLElement>}
        style={{
          padding: '5rem 2rem',
          background: 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)',
          position: 'relative'
        }}
      >
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{
              fontFamily: "'Cinzel', serif",
              fontSize: '3.5rem',
              fontWeight: 700,
              marginBottom: '2rem',
              color: '#ffffff'
            }}>
              Featured Projects
            </h2>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.2rem',
              color: 'rgba(255,255,255,0.8)',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              Explore some of our most significant achievements across different sectors
            </p>
          </div>

          {/* Project Showcase Cards */}
          {isLoadingProjects ? (
            <div style={{ textAlign: 'center', padding: '4rem' }}>
              <div style={{
                width: '50px',
                height: '50px',
                border: '3px solid rgba(212, 175, 55, 0.3)',
                borderTop: '3px solid #d4af37',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite',
                margin: '0 auto'
              }} />
              <p style={{ marginTop: '1rem', color: 'rgba(255,255,255,0.6)' }}>Loading featured projects...</p>
            </div>
          ) : featuredProjects.length > 0 ? (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
              gap: '3rem'
            }}>
              {featuredProjects.map((project, index) => (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                style={{
                  textDecoration: 'none',
                  color: 'inherit'
                }}
              >
                <div
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    backdropFilter: 'blur(15px)',
                    borderRadius: '5px',
                    overflow: 'hidden',
                    border: '1px solid rgba(255,255,255,0.1)',
                    transition: 'all 0.4s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)'
                    e.currentTarget.style.boxShadow = '0 20px 60px rgba(255,230,100,0.2)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.2)'
                  }}
                >
                  <div style={{
                    height: '250px',
                    background: `linear-gradient(135deg, rgba(255,230,100,0.2) 0%, rgba(0,0,0,0.8) 100%), url(${getProjectImageUrl(project)})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    display: 'flex',
                    alignItems: 'flex-end',
                    padding: '2rem'
                  }}>
                    <div>
                      {project.propertyType && (
                        <span style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '0.9rem',
                          color: 'rgba(255,230,100,0.9)',
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          letterSpacing: '0.1em'
                        }}>
                          {project.propertyType}
                        </span>
                      )}
                      <h3 style={{
                        fontFamily: "'Cinzel', serif",
                        fontSize: '1.8rem',
                        fontWeight: 700,
                        color: '#ffffff',
                        margin: '0.5rem 0 0 0'
                      }}>
                        {project.name}
                      </h3>
                    </div>
                  </div>
                  
                  <div style={{ padding: '2rem' }}>
                    {project.name && (
                      <p style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: '1rem',
                        color: 'rgba(255,255,255,0.8)',
                        lineHeight: 1.6,
                        marginBottom: '2rem',
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                      }}>
                        {project.name}
                      </p>
                    )}
                    
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '1rem'
                    }}>
                      {project.location && (
                        <div style={{ textAlign: 'center' }}>
                          <div style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '1.2rem',
                            fontWeight: 700,
                            color: '#ffffff',
                            marginBottom: '0.25rem'
                          }}>
                            {project.location}
                          </div>
                          <div style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '0.8rem',
                            color: 'rgba(255,255,255,0.6)',
                            textTransform: 'uppercase'
                          }}>
                            Location
                          </div>
                        </div>
                      )}
                      {project.propertyType && (
                        <div style={{ textAlign: 'center' }}>
                          <div style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '1.2rem',
                            fontWeight: 700,
                            color: '#ffffff',
                            marginBottom: '0.25rem'
                          }}>
                            {project.propertyType}
                          </div>
                          <div style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '0.8rem',
                            color: 'rgba(255,255,255,0.6)',
                            textTransform: 'uppercase'
                          }}>
                            Type
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '4rem' }}>
              <p style={{ 
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '1.2rem',
                color: 'rgba(255,255,255,0.6)' 
              }}>
                No featured projects available at the moment.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section style={{
        padding: '4rem 2rem',
        background: 'linear-gradient(135deg, rgba(255,230,100,0.1) 0%, transparent 100%)',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{
            fontFamily: "'Cinzel', serif",
            fontSize: '3rem',
            fontWeight: 700,
            marginBottom: '2rem',
            color: '#ffffff'
          }}>
            Ready to Start Your Project?
          </h2>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '1.2rem',
            color: 'rgba(255,255,255,0.8)',
            marginBottom: '2rem',
            lineHeight: 1.6
          }}>
            Let's discuss how we can bring your vision to life with our comprehensive construction services.
          </p>
          <Link to="/contact">
            <button style={{
              background: 'linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)',
              color: '#000000',
              border: 'none',
              padding: '1.2rem 3rem',
              borderRadius: '5px',
              fontFamily: "'Inter', sans-serif",
              fontSize: '1.1rem',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 8px 32px rgba(255, 215, 0, 0.3)',
              textDecoration: 'none',
              display: 'inline-block'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 12px 40px rgba(255, 215, 0, 0.4)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 8px 32px rgba(255, 215, 0, 0.3)'
            }}>
              Get Started Today
            </button>
          </Link>
        </div>
      </section>
    </div>
  )
}
