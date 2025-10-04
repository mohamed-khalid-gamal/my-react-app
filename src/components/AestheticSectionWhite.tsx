import React, { useEffect, useRef, useState } from 'react'
import { useParallax } from '../hooks/useParallax'

export function AestheticSectionWhite() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [activeFeature, setActiveFeature] = useState(0)
  
  // Parallax effects
  const titleRef = useParallax(0.02)
  const feature1Ref = useParallax(0.03)
  const feature2Ref = useParallax(0.025)
  const feature3Ref = useParallax(0.035)
  const centerPieceRef = useParallax(0.04)

  // Features data
  const features = [
    {
      title: 'Vision & Innovation',
      description: 'Pioneering the future of construction with cutting-edge technology and sustainable practices.',
      stat: '20+',
      statLabel: 'Years of Innovation'
    },
    {
      title: 'Quality & Precision',
      description: 'Every project is executed with meticulous attention to detail and uncompromising quality standards.',
      stat: '100%',
      statLabel: 'Quality Guarantee'
    },
    {
      title: 'Trust & Partnership',
      description: 'Building lasting relationships through transparency, reliability, and exceptional service.',
      stat: '500+',
      statLabel: 'Trusted Partners'
    }
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { 
        threshold: 0.2,
        rootMargin: '0px 0px -5% 0px'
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

  // Auto-rotate features
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section 
      ref={sectionRef}
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(3rem, 8vw, 8rem) clamp(1rem, 5vw, 4rem)',
        background: 'linear-gradient(180deg, #ffffff 0%, #f8f9fa 50%, #ffffff 100%)',
        overflow: 'hidden'
      }}
    >
      {/* Decorative background elements */}
      <div style={{
        position: 'absolute',
        top: '10%',
        right: '5%',
        width: '300px',
        height: '300px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0, 0, 0, 0.02) 0%, transparent 70%)',
        filter: 'blur(40px)',
        animation: 'float-slow 15s ease-in-out infinite'
      }} />
      
      <div style={{
        position: 'absolute',
        bottom: '15%',
        left: '8%',
        width: '250px',
        height: '250px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0, 0, 0, 0.03) 0%, transparent 70%)',
        filter: 'blur(30px)',
        animation: 'float-slow 18s ease-in-out infinite reverse'
      }} />

      {/* Subtle grid pattern */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 0, 0, 0.02) 1px, transparent 1px)',
        backgroundSize: '50px 50px',
        opacity: 0.3,
        pointerEvents: 'none'
      }} />

      {/* Gradient overlay to blend into footer */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to bottom, transparent 0%, transparent 85%, rgba(37, 35, 25, 0.02) 87%, rgba(37, 35, 25, 0.1) 90%, rgba(37, 35, 25, 0.25) 92%, rgba(37, 35, 25, 0.5) 94%, rgba(37, 35, 25, 0.75) 96%, rgba(37, 35, 25, 0.9) 98%, rgba(37, 35, 25, 1) 100%)',
        pointerEvents: 'none',
        zIndex: 5
      }} />

      {/* Main Content Container */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        width: '100%',
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        
        {/* Section Title */}
        <div 
          ref={titleRef}
          style={{
            textAlign: 'center',
            marginBottom: 'clamp(3rem, 6vw, 5rem)',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
          }}
        >
          <h2 style={{
            fontFamily: "'Cinzel', serif",
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 700,
            color: '#000000',
            marginBottom: '1rem',
            letterSpacing: '-0.02em',
            lineHeight: 1.2
          }}>
            Building Excellence
          </h2>
          <div style={{
            width: '80px',
            height: '3px',
            background: 'linear-gradient(90deg, transparent, #000000, transparent)',
            margin: '0 auto',
            marginBottom: '1.5rem'
          }} />
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
            color: '#333333',
            maxWidth: '700px',
            margin: '0 auto',
            lineHeight: 1.7
          }}>
            Our commitment to excellence is reflected in every aspect of our work, from innovative design to flawless execution.
          </p>
        </div>

        {/* Three Feature Cards with Center Piece */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: window.innerWidth > 1024 ? '1fr auto 1fr' : '1fr',
          gap: 'clamp(2rem, 4vw, 4rem)',
          alignItems: 'center',
          marginBottom: 'clamp(3rem, 5vw, 5rem)'
        }}>
          
          {/* Feature Card 1 */}
          <div 
            ref={feature1Ref}
            style={{
              background: '#ffffff',
              padding: 'clamp(2rem, 4vw, 3rem)',
              borderRadius: 'var(--radius-md)',
              border: '2px solid rgba(0, 0, 0, 0.08)',
              boxShadow: activeFeature === 0 
                ? '0 20px 60px rgba(0, 0, 0, 0.15)' 
                : '0 8px 30px rgba(0, 0, 0, 0.08)',
              transition: 'all var(--transition-base)',
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden',
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateX(0)' : 'translateX(-50px)',
              transitionDelay: '0.2s'
            }}
            onMouseEnter={() => setActiveFeature(0)}
            onClick={() => setActiveFeature(0)}
          >
            {/* Active indicator */}
            {activeFeature === 0 && (
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: 'linear-gradient(90deg, transparent, #000000, transparent)',
                animation: 'shimmer 2s ease-in-out infinite'
              }} />
            )}
            
            <div style={{
              fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
              fontWeight: 700,
              color: '#000000',
              marginBottom: '0.5rem',
              fontFamily: "'Inter', sans-serif"
            }}>
              {features[0].stat}
            </div>
            <div style={{
              fontSize: 'clamp(0.85rem, 2vw, 1rem)',
              color: '#666666',
              marginBottom: '1.5rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              {features[0].statLabel}
            </div>
            <h3 style={{
              fontFamily: "'Cinzel', serif",
              fontSize: 'clamp(1.3rem, 3vw, 1.6rem)',
              fontWeight: 600,
              color: '#000000',
              marginBottom: '1rem'
            }}>
              {features[0].title}
            </h3>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(1rem, 2vw, 1.1rem)',
              color: '#555555',
              lineHeight: 1.7
            }}>
              {features[0].description}
            </p>
          </div>

          {/* Center Decorative Piece */}
          {window.innerWidth > 1024 && (
            <div 
              ref={centerPieceRef}
              style={{
                position: 'relative',
                width: '200px',
                height: '200px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {/* Rotating hexagon */}
              <div style={{
                position: 'absolute',
                width: '150px',
                height: '150px',
                background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.05) 0%, rgba(0, 0, 0, 0.02) 100%)',
                clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                animation: 'rotate-hexagon 20s linear infinite',
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)'
              }} />
              
              {/* Logo only - no circle */}
              <img
                src="/logo-500-mono.webp"
                alt="Elzahy Group"
                style={{
                  position: 'absolute',
                  width: '180px',
                  height: '180px',
                  objectFit: 'contain',
                  zIndex: 2,
                  filter: 'drop-shadow(0 5px 25px rgba(0, 0, 0, 0.15))'
                }}
              />

              {/* Orbital dots */}
              {[0, 1, 2].map((i) => (
                <div 
                  key={i}
                  style={{
                    position: 'absolute',
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: activeFeature === i ? '#000000' : 'rgba(0, 0, 0, 0.2)',
                    transition: 'all var(--transition-base)',
                    transform: `rotate(${i * 120}deg) translateY(-80px)`,
                    boxShadow: activeFeature === i ? '0 0 20px rgba(0, 0, 0, 0.5)' : 'none'
                  }}
                />
              ))}
            </div>
          )}

          {/* Feature Card 2 */}
          <div 
            ref={feature2Ref}
            style={{
              background: '#ffffff',
              padding: 'clamp(2rem, 4vw, 3rem)',
              borderRadius: 'var(--radius-md)',
              border: '2px solid rgba(0, 0, 0, 0.08)',
              boxShadow: activeFeature === 1 
                ? '0 20px 60px rgba(0, 0, 0, 0.15)' 
                : '0 8px 30px rgba(0, 0, 0, 0.08)',
              transition: 'all var(--transition-base)',
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden',
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
              transitionDelay: '0.4s'
            }}
            onMouseEnter={() => setActiveFeature(1)}
            onClick={() => setActiveFeature(1)}
          >
            {/* Active indicator */}
            {activeFeature === 1 && (
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: 'linear-gradient(90deg, transparent, #000000, transparent)',
                animation: 'shimmer 2s ease-in-out infinite'
              }} />
            )}
            
            <div style={{
              fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
              fontWeight: 700,
              color: '#000000',
              marginBottom: '0.5rem',
              fontFamily: "'Inter', sans-serif"
            }}>
              {features[1].stat}
            </div>
            <div style={{
              fontSize: 'clamp(0.85rem, 2vw, 1rem)',
              color: '#666666',
              marginBottom: '1.5rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              {features[1].statLabel}
            </div>
            <h3 style={{
              fontFamily: "'Cinzel', serif",
              fontSize: 'clamp(1.3rem, 3vw, 1.6rem)',
              fontWeight: 600,
              color: '#000000',
              marginBottom: '1rem'
            }}>
              {features[1].title}
            </h3>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(1rem, 2vw, 1.1rem)',
              color: '#555555',
              lineHeight: 1.7
            }}>
              {features[1].description}
            </p>
          </div>
        </div>

        {/* Feature Card 3 - Full Width Below */}
        <div 
          ref={feature3Ref}
          style={{
            background: '#ffffff',
            padding: 'clamp(2rem, 4vw, 3rem)',
            borderRadius: 'var(--radius-md)',
            border: '2px solid rgba(0, 0, 0, 0.08)',
            boxShadow: activeFeature === 2 
              ? '0 20px 60px rgba(0, 0, 0, 0.15)' 
              : '0 8px 30px rgba(0, 0, 0, 0.08)',
            transition: 'all var(--transition-base)',
            cursor: 'pointer',
            position: 'relative',
            overflow: 'hidden',
            textAlign: 'center',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateX(0)' : 'translateX(50px)',
            transitionDelay: '0.6s'
          }}
          onMouseEnter={() => setActiveFeature(2)}
          onClick={() => setActiveFeature(2)}
        >
          {/* Active indicator */}
          {activeFeature === 2 && (
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: 'linear-gradient(90deg, transparent, #000000, transparent)',
              animation: 'shimmer 2s ease-in-out infinite'
            }} />
          )}
          
          <h3 style={{
            fontFamily: "'Cinzel', serif",
            fontSize: 'clamp(1.5rem, 4vw, 2rem)',
            fontWeight: 600,
            color: '#000000',
            marginBottom: '2.5rem',
            letterSpacing: '-0.01em'
          }}>
            Trusted By Industry Leaders
          </h3>

          {/* Infinite scrolling partner logos - Row 1 */}
          <div style={{
            position: 'relative',
            width: '100%',
            overflow: 'hidden',
            marginBottom: '1.5rem'
          }}>
            {/* Gradient overlays */}
            <div style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: '80px',
              background: 'linear-gradient(to right, #ffffff, transparent)',
              zIndex: 2,
              pointerEvents: 'none'
            }} />
            <div style={{
              position: 'absolute',
              right: 0,
              top: 0,
              bottom: 0,
              width: '80px',
              background: 'linear-gradient(to left, #ffffff, transparent)',
              zIndex: 2,
              pointerEvents: 'none'
            }} />

            {/* Scrolling container - Left to Right */}
            <div style={{
              display: 'flex',
              gap: '2rem',
              animation: 'scroll-partners-ltr 25s linear infinite'
            }}>
              {[...Array(10)].map((_, index) => (
                <div
                  key={`logo-row1-1-${index}`}
                  style={{
                    flex: '0 0 140px',
                    height: '90px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '1.2rem',
                    background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.02) 0%, rgba(0, 0, 0, 0.01) 100%)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid rgba(0, 0, 0, 0.06)',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px) scale(1.05)'
                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.08)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0) scale(1)'
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.04)'
                  }}
                >
                  <img
                    src="/logo-500-mono.webp"
                    alt={`Partner ${index + 1}`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      opacity: 0.6,
                      filter: 'grayscale(100%)',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.opacity = '1'
                      e.currentTarget.style.filter = 'grayscale(0%)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = '0.6'
                      e.currentTarget.style.filter = 'grayscale(100%)'
                    }}
                  />
                </div>
              ))}
              {[...Array(10)].map((_, index) => (
                <div
                  key={`logo-row1-2-${index}`}
                  style={{
                    flex: '0 0 140px',
                    height: '90px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '1.2rem',
                    background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.02) 0%, rgba(0, 0, 0, 0.01) 100%)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid rgba(0, 0, 0, 0.06)',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px) scale(1.05)'
                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.08)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0) scale(1)'
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.04)'
                  }}
                >
                  <img
                    src="/logo-500-mono.webp"
                    alt={`Partner ${index + 1}`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      opacity: 0.6,
                      filter: 'grayscale(100%)',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.opacity = '1'
                      e.currentTarget.style.filter = 'grayscale(0%)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = '0.6'
                      e.currentTarget.style.filter = 'grayscale(100%)'
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 - Reverse direction */}
          <div style={{
            position: 'relative',
            width: '100%',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: '80px',
              background: 'linear-gradient(to right, #ffffff, transparent)',
              zIndex: 2,
              pointerEvents: 'none'
            }} />
            <div style={{
              position: 'absolute',
              right: 0,
              top: 0,
              bottom: 0,
              width: '80px',
              background: 'linear-gradient(to left, #ffffff, transparent)',
              zIndex: 2,
              pointerEvents: 'none'
            }} />

            <div style={{
              display: 'flex',
              gap: '2rem',
              animation: 'scroll-partners-rtl 25s linear infinite'
            }}>
              {[...Array(10)].map((_, index) => (
                <div
                  key={`logo-row2-1-${index}`}
                  style={{
                    flex: '0 0 140px',
                    height: '90px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '1.2rem',
                    background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.02) 0%, rgba(0, 0, 0, 0.01) 100%)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid rgba(0, 0, 0, 0.06)',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px) scale(1.05)'
                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.08)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0) scale(1)'
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.04)'
                  }}
                >
                  <img
                    src="/logo-500-mono.webp"
                    alt={`Partner ${index + 1}`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      opacity: 0.6,
                      filter: 'grayscale(100%)',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.opacity = '1'
                      e.currentTarget.style.filter = 'grayscale(0%)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = '0.6'
                      e.currentTarget.style.filter = 'grayscale(100%)'
                    }}
                  />
                </div>
              ))}
              {[...Array(10)].map((_, index) => (
                <div
                  key={`logo-row2-2-${index}`}
                  style={{
                    flex: '0 0 140px',
                    height: '90px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '1.2rem',
                    background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.02) 0%, rgba(0, 0, 0, 0.01) 100%)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid rgba(0, 0, 0, 0.06)',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px) scale(1.05)'
                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.08)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0) scale(1)'
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.04)'
                  }}
                >
                  <img
                    src="/logo-500-mono.webp"
                    alt={`Partner ${index + 1}`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      opacity: 0.6,
                      filter: 'grayscale(100%)',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.opacity = '1'
                      e.currentTarget.style.filter = 'grayscale(0%)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = '0.6'
                      e.currentTarget.style.filter = 'grayscale(100%)'
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Tagline with CTA */}
        <div style={{
          marginTop: 'clamp(3rem, 5vw, 5rem)',
          textAlign: 'center',
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          transitionDelay: '0.8s'
        }}>
          <p style={{
            fontFamily: "'Cinzel', serif",
            fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
            color: '#000000',
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '2rem'
          }}>
            Where Vision Meets Reality
          </p>
          
          {/* CTA Button */}
          <a
            href="/consult"
            style={{
              display: 'inline-block',
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
              fontWeight: 600,
              color: '#ffffff',
              background: 'linear-gradient(135deg, #000000 0%, #1a1a1a 100%)',
              padding: 'clamp(0.9rem, 2vw, 1.2rem) clamp(2rem, 4vw, 3rem)',
              borderRadius: 'var(--radius-md)',
              border: '2px solid #000000',
              textDecoration: 'none',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
              transition: 'all 0.3s ease',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)'
              e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.25)'
              e.currentTarget.style.background = 'linear-gradient(135deg, #1a1a1a 0%, #000000 100%)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)'
              e.currentTarget.style.background = 'linear-gradient(135deg, #000000 0%, #1a1a1a 100%)'
            }}
          >
            Schedule a Meeting
          </a>
        </div>
      </div>

      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(20px, -20px); }
        }

        @keyframes rotate-hexagon {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes shimmer {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }

        @keyframes scroll-partners-ltr {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-140px * 10 - 2rem * 10)); }
        }

        @keyframes scroll-partners-rtl {
          0% { transform: translateX(calc(-140px * 10 - 2rem * 10)); }
          100% { transform: translateX(0); }
        }

        @media (max-width: 1024px) {
          .center-piece {
            display: none !important;
          }
        }
      `}</style>
    </section>
  )
}

