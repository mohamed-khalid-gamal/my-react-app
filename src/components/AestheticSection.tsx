import React, { useEffect, useRef, useState } from 'react'
import { useParallax } from '../hooks/useParallax'
import { useCounter } from '../hooks/useCounter'
import { SlidingPanel } from './SlidingPanel'
import { ResponsiveImage } from './ResponsiveImage'

// Gallery images from public/gallery
const galleryImages = [
  '/gallery/0.jpeg',
  '/gallery/1.jpg',
  '/gallery/2.jpg',
  '/gallery/3.png',
  '/gallery/4.png',
  '/gallery/5.jpeg',
  '/gallery/6.jpeg',
  '/gallery/7.jpeg',
  '/gallery/8.jpeg',
  '/gallery/9.jpeg',
  '/gallery/10.jpeg',
  '/gallery/11.jpeg'
]

interface Props {
  scrollProgress?: number
  currentSection?: number
}

export function AestheticSection({ scrollProgress = 0, currentSection = 0 }: Props) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [startCounting, setStartCounting] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  
  // Enhanced parallax effects - subtle but noticeable
  const logoRef = useParallax(0.03)
  const logoImageRef = useParallax(0.04)
  const stat1Ref = useParallax(0.02)
  const stat2Ref = useParallax(0.025)
  const stat3Ref = useParallax(0.02)
  const backgroundRef = useParallax(0.01)
  
  // Counter animations
  const count1 = useCounter(500, 2000, startCounting)
  const count2 = useCounter(25, 2000, startCounting)
  const count3 = useCounter(100, 2000, startCounting)

  // Mobile detection
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCounting(true)
        }
      },
      { 
        threshold: 0.25,
        rootMargin: '0px 0px -10% 0px'
      }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  // Auto-scroll gallery images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length)
    }, 3000) // Change image every 3 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <section 
      ref={sectionRef}
      style={{
        position: 'relative',
        minHeight: '100vh',
        background: 'var(--gradient-black)',
        overflow: 'visible',
        display: 'flex',
        alignItems: 'center',
        padding: 'clamp(3rem, 8vh, 6rem) clamp(1rem, 4vw, 2rem)',
        width: '100%',
        margin: 0
      }}
    >
      {/* Professional background effects with reduced gold */}
      <div
        ref={backgroundRef}
        className="parallax-bg"
        style={{
          position: 'absolute',
          top: '0',
          left: '0',
          right: '0',
          bottom: '0',
          background: 'radial-gradient(circle at 30% 20%, rgba(212, 175, 55, 0.05) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(255, 215, 0, 0.03) 0%, transparent 50%)',
          pointerEvents: 'none',
          zIndex: 0,
          transform: `translateY(${scrollProgress * 20}px)`
        }}
      />

      {/* Floating elements for depth */}
      <div className="parallax-float" style={{
        position: 'absolute',
        top: '20%',
        right: '10%',
        width: '100px',
        height: '100px',
        background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, rgba(184, 134, 11, 0.05) 100%)',
        borderRadius: 'var(--radius-md)',
        zIndex: 1
      }} />

      <div className="parallax-float" style={{
        position: 'absolute',
        bottom: '15%',
        left: '5%',
        width: '80px',
        height: '80px',
        background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.08) 0%, rgba(184, 134, 11, 0.04) 100%)',
        borderRadius: 'var(--radius-md)',
        zIndex: 1,
        animationDelay: '2s'
      }} />

      {/* Gradient overlay to blend into white section below */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to bottom, transparent 0%, transparent 85%, rgba(255, 255, 255, 0.05) 87%, rgba(255, 255, 255, 0.15) 90%, rgba(255, 255, 255, 0.3) 92%, rgba(255, 255, 255, 0.5) 94%, rgba(255, 255, 255, 0.7) 96%, rgba(255, 255, 255, 0.85) 98%, rgba(255, 255, 255, 1) 100%)',
        pointerEvents: 'none',
        zIndex: 9
      }} />

      {/* Content Container */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1fr auto',
        gap: isMobile ? '2rem' : 'clamp(2rem, 5vw, 4rem)',
        alignItems: 'center',
        width: '100%',
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        
        {/* Left side - Enhanced Content with Professional Design */}
        <div style={{ 
          display: 'flex',
          flexDirection: 'column',
          gap: '2rem'
        }}>
          {/* Main Content Card */}
          <div 
            ref={logoRef}
            style={{
              background: 'linear-gradient(135deg, var(--black-800) 0%, var(--black-700) 100%)',
              borderRadius: 'var(--radius-md)',
              padding: 'clamp(1.5rem, 4vw, 3rem)',
              border: '2px solid rgba(212, 175, 55, 0.3)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.6), 0 0 20px rgba(212, 175, 55, 0.15)',
              transition: 'all var(--transition-base)',
              cursor: 'pointer',
              position: 'relative',
              zIndex: 5,
              overflow: 'hidden'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-6px) scale(1.01)'
              e.currentTarget.style.boxShadow = 'var(--shadow-gold-glow)'
              e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.4)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)'
              e.currentTarget.style.boxShadow = 'var(--shadow-gold)'
              e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.2)'
            }}>
            {/* Animated shine effect - reduced golden */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: '-100%',
              width: '50%',
              height: '100%',
              background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.03), transparent)',
              animation: 'shine 3s infinite',
              pointerEvents: 'none'
            }} />
            
            <style>{`
              @keyframes shine {
                0% { left: -100%; }
                20%, 100% { left: 200%; }
              }
            `}</style>
            
            <h2 style={{
              fontFamily: "'Cinzel', serif",
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              fontWeight: 700,
              marginBottom: '1.5rem',
              color: '#ffffff',
              textAlign: 'center',
              transition: 'all var(--transition-base)',
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)'
            }}>
              Our Excellence
            </h2>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
              lineHeight: '1.8',
              color: '#ffffff',
              textAlign: 'center',
              marginBottom: '1.5rem',
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.8)'
            }}>
              With over two decades of experience, we have built a legacy of excellence in construction and infrastructure development. Our commitment to quality and innovation sets us apart.
            </p>
            
            {/* Endless Gallery Carousel */}
            <div style={{
              position: 'relative',
              width: '100%',
              height: '200px',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)'
            }}>
              {galleryImages.map((img, idx) => (
                <div
                  key={idx}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    opacity: idx === currentImageIndex ? 1 : 0,
                    transition: 'opacity 1s ease-in-out',
                    zIndex: idx === currentImageIndex ? 1 : 0
                  }}
                >
                  <ResponsiveImage
                    src={img}
                    alt={`Gallery ${idx + 1}`}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center'
                    }}
                  />
                </div>
              ))}
              
              {/* Gallery indicators */}
              <div style={{
                position: 'absolute',
                bottom: '10px',
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                gap: '6px',
                zIndex: 2
              }}>
                {galleryImages.map((_, idx) => (
                  <div
                    key={idx}
                    style={{
                      width: idx === currentImageIndex ? '20px' : '8px',
                      height: '8px',
                      borderRadius: '4px',
                      background: idx === currentImageIndex 
                        ? 'rgba(255, 255, 255, 0.9)' 
                        : 'rgba(255, 255, 255, 0.3)',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer'
                    }}
                    onClick={() => setCurrentImageIndex(idx)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Enhanced Statistics Cards - Hidden on mobile */}
          {!isMobile && (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
              gap: '1rem'
            }}>
            <div 
              ref={stat1Ref}
              style={{
                background: 'linear-gradient(135deg, var(--black-700) 0%, var(--black-600) 100%)',
                padding: 'clamp(1rem, 3vw, 1.5rem)',
                borderRadius: 'var(--radius-md)',
                textAlign: 'center',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
                transition: 'all var(--transition-base)',
                animationDelay: '0.1s',
                position: 'relative',
                zIndex: 5,
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)'
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.7), 0 0 30px rgba(255, 255, 255, 0.1)'
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)'
                e.currentTarget.style.background = 'linear-gradient(135deg, var(--black-600) 0%, var(--black-500) 100%)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)'
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)'
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)'
                e.currentTarget.style.background = 'linear-gradient(135deg, var(--black-700) 0%, var(--black-600) 100%)'
              }}
            >
              <div style={{
                fontSize: 'clamp(1.5rem, 4vw, 2rem)',
                fontWeight: 700,
                color: '#ffffff',
                marginBottom: '0.5rem',
                textShadow: '0 2px 8px rgba(255, 255, 255, 0.3)',
                transition: 'all var(--transition-base)'
              }}>
                {count1}+
              </div>
              <div style={{
                fontSize: 'clamp(0.75rem, 2vw, 0.9rem)',
                color: '#ffffff',
                fontWeight: 500,
                opacity: 0.9
              }}>
                Projects Completed
              </div>
            </div>

            <div 
              ref={stat2Ref}
              style={{
                background: 'linear-gradient(135deg, var(--black-700) 0%, var(--black-600) 100%)',
                padding: 'clamp(1rem, 3vw, 1.5rem)',
                borderRadius: 'var(--radius-md)',
                textAlign: 'center',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
                transition: 'all var(--transition-base)',
                animationDelay: '0.2s',
                position: 'relative',
                zIndex: 5,
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)'
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.7), 0 0 30px rgba(255, 255, 255, 0.1)'
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)'
                e.currentTarget.style.background = 'linear-gradient(135deg, var(--black-600) 0%, var(--black-500) 100%)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)'
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)'
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)'
                e.currentTarget.style.background = 'linear-gradient(135deg, var(--black-700) 0%, var(--black-600) 100%)'
              }}
            >
              <div style={{
                fontSize: 'clamp(1.5rem, 4vw, 2rem)',
                fontWeight: 700,
                color: '#ffffff',
                marginBottom: '0.5rem',
                textShadow: '0 2px 8px rgba(255, 255, 255, 0.3)',
                transition: 'all var(--transition-base)'
              }}>
                {count2}+
              </div>
              <div style={{
                fontSize: 'clamp(0.75rem, 2vw, 0.9rem)',
                color: '#ffffff',
                fontWeight: 500,
                opacity: 0.9
              }}>
                Years Experience
              </div>
            </div>

            <div 
              ref={stat3Ref}
              style={{
                background: 'linear-gradient(135deg, var(--black-700) 0%, var(--black-600) 100%)',
                padding: 'clamp(1rem, 3vw, 1.5rem)',
                borderRadius: 'var(--radius-md)',
                textAlign: 'center',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
                transition: 'all var(--transition-base)',
                animationDelay: '0.3s',
                position: 'relative',
                zIndex: 5,
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)'
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.7), 0 0 30px rgba(255, 255, 255, 0.1)'
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)'
                e.currentTarget.style.background = 'linear-gradient(135deg, var(--black-600) 0%, var(--black-500) 100%)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)'
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)'
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)'
                e.currentTarget.style.background = 'linear-gradient(135deg, var(--black-700) 0%, var(--black-600) 100%)'
              }}
            >
              <div style={{
                fontSize: 'clamp(1.5rem, 4vw, 2rem)',
                fontWeight: 700,
                color: '#ffffff',
                marginBottom: '0.5rem',
                textShadow: '0 2px 8px rgba(255, 255, 255, 0.3)',
                transition: 'all var(--transition-base)'
              }}>
                {count3}%
              </div>
              <div style={{
                fontSize: 'clamp(0.75rem, 2vw, 0.9rem)',
                color: '#ffffff',
                fontWeight: 500,
                opacity: 0.9
              }}>
                Client Satisfaction
              </div>
            </div>
          </div>
          )}
        </div>

        {/* Right side - Animated Logo */}
        {!isMobile && (
          <div 
            ref={logoImageRef}
            style={{
              position: 'relative',
              width: 'clamp(200px, 30vw, 400px)',
              height: 'clamp(200px, 30vw, 400px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0'
            }}
          >
          {/* Animated background rings */}
          <div style={{
            position: 'absolute',
            inset: '-20px',
            borderRadius: '50%',
            border: '2px solid rgba(255, 255, 255, 0.1)',
            animation: 'rotate 20s linear infinite'
          }} />
          <div style={{
            position: 'absolute',
            inset: '-40px',
            borderRadius: '50%',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            animation: 'rotate 30s linear infinite reverse'
          }} />
          
          {/* Glow effect */}
          <div style={{
            position: 'absolute',
            inset: '20%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
            filter: 'blur(20px)',
            animation: 'pulse-glow 3s ease-in-out infinite'
          }} />

          {/* Logo container */}
          <div style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '3px solid rgba(255, 255, 255, 0.2)',
            boxShadow: '0 10px 50px rgba(0, 0, 0, 0.5), 0 0 50px rgba(255, 255, 255, 0.1)',
            background: 'linear-gradient(135deg, var(--black-700) 0%, var(--black-800) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all var(--transition-base)',
            animation: 'float 6s ease-in-out infinite'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)'
            e.currentTarget.style.boxShadow = '0 15px 60px rgba(0, 0, 0, 0.7), 0 0 80px rgba(255, 255, 255, 0.2)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)'
            e.currentTarget.style.boxShadow = '0 10px 50px rgba(0, 0, 0, 0.5), 0 0 50px rgba(255, 255, 255, 0.1)'
          }}
          >
            <img
              src="/logo-500.webp"
              alt="Elzahy Group Logo"
              style={{
                width: '70%',
                height: '70%',
                objectFit: 'contain',
                filter: 'drop-shadow(0 4px 20px rgba(0, 0, 0, 0.5))'
              }}
            />
          </div>

          <style>{`
            @keyframes rotate {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }

            @keyframes pulse-glow {
              0%, 100% { opacity: 0.5; transform: scale(1); }
              50% { opacity: 1; transform: scale(1.1); }
            }

            @keyframes float {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-20px); }
            }
          `}</style>
          </div>
        )}

        {/* Mobile Layout - Logo and Stats Combined */}
        {isMobile && (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.5rem',
            marginTop: '2rem'
          }}>
            {/* Mobile Logo - Moved up */}
            <div 
              ref={logoImageRef}
              style={{
                position: 'relative',
                width: '120px',
                height: '120px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {/* Simplified mobile logo */}
              <div style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                overflow: 'hidden',
                border: '2px solid rgba(255, 255, 255, 0.2)',
                boxShadow: '0 8px 30px rgba(0, 0, 0, 0.5)',
                background: 'linear-gradient(135deg, var(--black-700) 0%, var(--black-800) 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <img
                  src="/logo-500.webp"
                  alt="Elzahy Group Logo"
                  style={{
                    width: '60%',
                    height: '60%',
                    objectFit: 'contain',
                    filter: 'drop-shadow(0 2px 10px rgba(0, 0, 0, 0.5))'
                  }}
                />
              </div>
            </div>

            {/* Mobile Stats - Positioned under logo */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '0.75rem',
              width: '100%',
              maxWidth: '300px'
            }}>
              <div 
                ref={stat1Ref}
                style={{
                  background: 'linear-gradient(135deg, var(--black-700) 0%, var(--black-600) 100%)',
                  padding: '1rem 0.5rem',
                  borderRadius: 'var(--radius-md)',
                  textAlign: 'center',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
                  transition: 'all var(--transition-base)',
                  animationDelay: '0.1s',
                  position: 'relative',
                  zIndex: 5,
                  overflow: 'hidden'
                }}
              >
                <div style={{
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  color: '#ffffff',
                  marginBottom: '0.25rem',
                  textShadow: '0 2px 8px rgba(255, 255, 255, 0.3)',
                  transition: 'all var(--transition-base)'
                }}>
                  {count1}+
                </div>
                <div style={{
                  fontSize: '0.7rem',
                  color: '#ffffff',
                  fontWeight: 500,
                  opacity: 0.9
                }}>
                  Projects
                </div>
              </div>

              <div 
                ref={stat2Ref}
                style={{
                  background: 'linear-gradient(135deg, var(--black-700) 0%, var(--black-600) 100%)',
                  padding: '1rem 0.5rem',
                  borderRadius: 'var(--radius-md)',
                  textAlign: 'center',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
                  transition: 'all var(--transition-base)',
                  animationDelay: '0.2s',
                  position: 'relative',
                  zIndex: 5,
                  overflow: 'hidden'
                }}
              >
                <div style={{
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  color: '#ffffff',
                  marginBottom: '0.25rem',
                  textShadow: '0 2px 8px rgba(255, 255, 255, 0.3)',
                  transition: 'all var(--transition-base)'
                }}>
                  {count2}+
                </div>
                <div style={{
                  fontSize: '0.7rem',
                  color: '#ffffff',
                  fontWeight: 500,
                  opacity: 0.9
                }}>
                  Years
                </div>
              </div>

              <div 
                ref={stat3Ref}
                style={{
                  background: 'linear-gradient(135deg, var(--black-700) 0%, var(--black-600) 100%)',
                  padding: '1rem 0.5rem',
                  borderRadius: 'var(--radius-md)',
                  textAlign: 'center',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
                  transition: 'all var(--transition-base)',
                  animationDelay: '0.3s',
                  position: 'relative',
                  zIndex: 5,
                  overflow: 'hidden'
                }}
              >
                <div style={{
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  color: '#ffffff',
                  marginBottom: '0.25rem',
                  textShadow: '0 2px 8px rgba(255, 255, 255, 0.3)',
                  transition: 'all var(--transition-base)'
                }}>
                  {count3}%
                </div>
                <div style={{
                  fontSize: '0.7rem',
                  color: '#ffffff',
                  fontWeight: 500,
                  opacity: 0.9
                }}>
                  Satisfaction
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}