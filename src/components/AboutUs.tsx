import React, { useEffect, useState } from 'react'
import { useParallax } from '../hooks/useParallax'
import { awardsApi } from '../api/awardsApi'
import type { AwardDto } from '../types/api'

export function AboutUs() {
  // Track active section for potential future use
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [activeSection, setActiveSection] = useState(0)
  
  // Mobile detection
  const [isMobile, setIsMobile] = useState(false)
  const [isTablet, setIsTablet] = useState(false)
  
  // Awards state
  const [awards, setAwards] = useState<AwardDto[]>([])
  const [awardsLoading, setAwardsLoading] = useState(true)
  const [awardsError, setAwardsError] = useState<string | null>(null)
  
  // Simple parallax refs
  const heroRef = useParallax(0.2)
  const missionRef = useParallax(0.3)
  const valuesRef = useParallax(0.25)

  // Fetch awards from backend
  const fetchAwards = async () => {
    try {
      setAwardsLoading(true)
      setAwardsError(null)
      
      // Call with isPublished=true to get only published awards
      const response = await awardsApi.getAwards({ isPublished: true })
      
      // Ensure response is an array and filter published awards (safety measure)
      const awardsArray = Array.isArray(response) ? response : []
      const publishedAwards = awardsArray.filter(award => award.isPublished)
      
      setAwards(publishedAwards)
      
    } catch (err) {
      console.error('Failed to fetch awards:', err)
      setAwardsError(err instanceof Error ? err.message : 'Failed to load awards')
      setAwards([])
    } finally {
      setAwardsLoading(false)
    }
  }

  // Get award image URL
  const getAwardImageUrl = (award: AwardDto) => {
    try {
      if (award.id) {
        return awardsApi.getAwardImageUrl(award.id)
      }
    } catch (error) {
      console.warn('Error getting award image URL:', error)
    }
    return null
  }

  // Split effects to avoid duplicate fetches and keep responsive behavior
  // 1) Screen size detection (runs once on mount, listens to resize)
  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth
      setIsMobile(width < 768)
      setIsTablet(width >= 768 && width < 1024)
    }
    checkScreenSize()
    window.addEventListener('resize', checkScreenSize)
    return () => window.removeEventListener('resize', checkScreenSize)
  }, [])

  // 2) Fetch awards once on mount
  useEffect(() => {
    fetchAwards()
  }, [])

  // 3) Scroll reveal observer retained for other sections (not awards)
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('.about-section')
      sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect()
        if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
          setActiveSection(index)
        }
      })
    }

    // Scroll reveal observer - adjusted for mobile
    const observerOptions = {
      threshold: isMobile ? 0.1 : 0.5,
      rootMargin: isMobile ? '0px 0px -50px 0px' : '0px 0px -200px 0px'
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

    window.addEventListener('scroll', handleScroll, { passive: true })
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
      observer.disconnect()
    }
  }, [isMobile])

  return (
    <div style={{ background: '#0f1115', color: '#ffffff', minHeight: '100vh' }}>
      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes shimmer {
            0% { background-position: -200% 0; }
            100% { background-position: 200% 0; }
          }
          
          @keyframes gentlePulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.02); }
          }
          
          @keyframes breathe {
            0%, 100% { 
              transform: scale(1) translateY(0);
              opacity: 0.8;
            }
            50% { 
              transform: scale(1.01) translateY(-2px);
              opacity: 1;
            }
          }
          
          @keyframes floatGently {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            33% { transform: translateY(-3px) rotate(1deg); }
            66% { transform: translateY(2px) rotate(-1deg); }
          }
          
          @keyframes glowPulse {
            0%, 100% { 
              box-shadow: 0 0 20px rgba(212, 175, 55, 0.3);
              text-shadow: 0 0 10px rgba(212, 175, 55, 0.2);
            }
            50% { 
              box-shadow: 0 0 30px rgba(212, 175, 55, 0.5);
              text-shadow: 0 0 20px rgba(212, 175, 55, 0.4);
            }
          }
          
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          @keyframes slideInLeft {
            from {
              opacity: 0;
              transform: translateX(-50px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
          
          @keyframes slideInRight {
            from {
              opacity: 0;
              transform: translateX(50px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
          
          .fade-in-up {
            animation: fadeInUp 0.8s ease-out forwards;
          }
          
          .shimmer-effect {
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
            background-size: 200% 100%;
            animation: shimmer 3s ease-in-out infinite;
          }
          
          .gentle-pulse {
            animation: gentlePulse 4s ease-in-out infinite;
          }
          
          .breathe {
            animation: breathe 6s ease-in-out infinite;
          }
          
          .float-gently {
            animation: floatGently 8s ease-in-out infinite;
          }
          
          .glow-pulse {
            animation: glowPulse 3s ease-in-out infinite;
          }
          
          .slide-in-left {
            animation: slideInLeft 1s ease-out forwards;
          }
          
          .slide-in-right {
            animation: slideInRight 1s ease-out forwards;
          }
          
          .parallax-section {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          }
          
          .parallax-section:hover {
            transform: translateY(-2px);
          }
          
          .scroll-reveal {
            opacity: 0;
            transform: translateY(${isMobile ? '40px' : '80px'});
            transition: all ${isMobile ? '1s' : '2s'} cubic-bezier(0.25, 0.46, 0.45, 0.94);
            transition-delay: 0.3s;
          }
          
          .scroll-reveal.revealed {
            opacity: 1;
            transform: translateY(0);
          }
          
          .scroll-reveal-left {
            opacity: 0;
            transform: translateX(${isMobile ? '-40px' : '-80px'});
            transition: all ${isMobile ? '1s' : '2s'} cubic-bezier(0.25, 0.46, 0.45, 0.94);
            transition-delay: 0.3s;
          }
          
          .scroll-reveal-left.revealed {
            opacity: 1;
            transform: translateX(0);
          }
          
          .scroll-reveal-right {
            opacity: 0;
            transform: translateX(${isMobile ? '40px' : '80px'});
            transition: all ${isMobile ? '1s' : '2s'} cubic-bezier(0.25, 0.46, 0.45, 0.94);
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
        className="about-section parallax-section"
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
          paddingTop: 'var(--nav-height)',
          overflow: 'hidden'
        }}
      >
        {/* Dark overlay for better text readability */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.5)',
          pointerEvents: 'none'
        }} />
        
        <div 
          className="fade-in-up breathe scroll-reveal"
          style={{ 
            textAlign: 'center', 
            maxWidth: isMobile ? '100%' : '900px', 
            padding: isMobile ? '0 1rem' : '0 2rem', 
            position: 'relative', 
            zIndex: 1
          }}
        >
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: isMobile ? '0.8rem' : isTablet ? '0.9rem' : '1rem',
            letterSpacing: '0.3em',
            opacity: 0.9,
            marginBottom: isMobile ? '1rem' : '1.5rem',
            color: '#D4AF37',
            textShadow: '0 2px 8px rgba(0,0,0,0.6)'
          }}>
            SINCE 1999
          </p>
          <h1 
            className="glow-pulse"
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: isMobile ? '2.5rem' : isTablet ? '3.5rem' : '4.5rem',
              fontWeight: 700,
              marginBottom: isMobile ? '1.5rem' : '2rem',
              letterSpacing: '0.05em',
              color: '#ffffff',
              textShadow: '0 4px 20px rgba(0,0,0,0.8), 0 2px 10px rgba(0,0,0,0.6)',
              filter: 'drop-shadow(0 0 15px rgba(212, 175, 55, 0.3))',
              lineHeight: isMobile ? '1.2' : '1.1'
            }}
          >
            ABOUT ELZAHY GROUP
          </h1>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: isMobile ? '1rem' : isTablet ? '1.2rem' : '1.4rem',
            lineHeight: '1.8',
            opacity: 0.9,
            maxWidth: isMobile ? '100%' : '700px',
            margin: '0 auto',
            color: '#ffffff',
            textShadow: '0 2px 10px rgba(0,0,0,0.7)'
          }}>
            Leading the construction industry with excellence, innovation, and unwavering commitment to quality since 1999.
          </p>
        </div>
      </section>

      {/* Who We Are Section */}
      <section 
        className="about-section parallax-section"
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          padding: '6rem 2rem',
          position: 'relative',
          backgroundImage: 'url(/about-us1.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          overflow: 'hidden'
        }}
      >
        {/* Dark overlay for better text readability */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.4)',
          pointerEvents: 'none'
        }} />
        
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', position: 'relative', zIndex: 1 }}>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', 
            gap: isMobile ? '2rem' : isTablet ? '3rem' : '4rem', 
            alignItems: 'center' 
          }}>
            <div className="slide-in-left scroll-reveal-left">
              <h2 
                className="shimmer-effect"
                style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: isMobile ? '2rem' : isTablet ? '2.5rem' : '3rem',
                  fontWeight: 700,
                  marginBottom: isMobile ? '1.5rem' : '2rem',
                  color: '#ffffff',
                  textShadow: '0 4px 20px rgba(0,0,0,0.8), 0 2px 10px rgba(0,0,0,0.6)',
                  padding: '0.5rem 1rem',
                  borderRadius: '5px'
                }}
              >
                Who We Are
              </h2>
              <p style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: isMobile ? '1rem' : isTablet ? '1.1rem' : '1.2rem',
                lineHeight: '1.8',
                color: '#ffffff',
                textShadow: '0 2px 10px rgba(0,0,0,0.7)',
                marginBottom: '1.5rem'
              }}>
                Established in 1999, ELZAHY GROUP has grown to become one of the leading firms in the construction and contracting industry.
              </p>
              <p style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: isMobile ? '1rem' : isTablet ? '1.1rem' : '1.2rem',
                lineHeight: '1.8',
                color: 'rgba(255,255,255,0.9)'
              }}>
                Over the years, our commitment to delivering high-quality projects has led to significant growth and a strong reputation in the industry.
              </p>
            </div>
            
            <div 
              className="slide-in-right scroll-reveal-right"
              style={{
                background: 'rgba(255,255,255,0.05)',
                backdropFilter: 'blur(10px)',
                borderRadius: '20px',
                padding: isMobile ? '2rem' : '3rem',
                border: '1px solid rgba(255,255,255,0.1)'
              }}
            >
              <h3 style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: isMobile ? '1.1rem' : isTablet ? '1.2rem' : '1.3rem',
                fontWeight: 600,
                marginBottom: isMobile ? '1.5rem' : '2rem',
                color: 'rgba(255,230,100,0.9)'
              }}>
                Our Expertise
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {[
                  'Residential Construction',
                  'Government & Educational Facilities',
                  'Infrastructure Projects',
                  'Dredging of Lakes & Ports',
                  'Road Paving & Construction',
                  'Culverts & Canals Development'
                ].map((item, index) => (
                  <li key={index} style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: isMobile ? '0.9rem' : '1rem',
                    color: 'rgba(255,255,255,0.85)',
                    marginBottom: isMobile ? '0.8rem' : '1rem',
                    paddingLeft: '1.5rem',
                    position: 'relative'
                  }}>
                    <span style={{
                      position: 'absolute',
                      left: 0,
                      top: '0.5rem',
                      width: '6px',
                      height: '6px',
                      background: 'rgba(255,230,100,0.8)',
                      borderRadius: '50%'
                    }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section 
        ref={missionRef as React.RefObject<HTMLElement>}
        className="about-section parallax-section"
        style={{
          minHeight: '80vh',
          display: 'flex',
          alignItems: 'center',
          padding: '6rem 2rem',
          backgroundImage: 'url(/about-us2.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Dark overlay for better text readability */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.4)',
          pointerEvents: 'none'
        }} />
        
        <div 
          className="fade-in-up float-gently scroll-reveal"
          style={{ 
            maxWidth: '1000px', 
            margin: '0 auto', 
            textAlign: 'center', 
            position: 'relative', 
            zIndex: 1,
            padding: isMobile ? '0 1rem' : '0 2rem'
          }}
        >
          <h2 style={{
            fontFamily: "'Cinzel', serif",
            fontSize: isMobile ? '2rem' : isTablet ? '2.5rem' : '3rem',
            fontWeight: 700,
            marginBottom: isMobile ? '2rem' : '2.5rem',
            color: '#ffffff',
            textShadow: '0 4px 20px rgba(0,0,0,0.8), 0 2px 10px rgba(0,0,0,0.6)'
          }}>
            Our Mission
          </h2>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: isMobile ? '1.1rem' : isTablet ? '1.3rem' : '1.5rem',
            lineHeight: '1.9',
            color: '#ffffff',
            textShadow: '0 2px 10px rgba(0,0,0,0.7)',
            fontStyle: 'italic'
          }}>
            "To lead as a global builder and developer, focusing on medium to large-scale commercial construction projects. We collaborate with both investors and developers to create landmarks that make a lasting impact."
          </p>
        </div>
      </section>

      {/* Core Values Section */}
      <section 
        ref={valuesRef as React.RefObject<HTMLElement>}
        className="about-section parallax-section"
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          padding: '6rem 2rem',
          position: 'relative',
          background: '#ffffff',
          color: '#0f1115',
          overflow: 'hidden'
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', padding: isMobile ? '0 1rem' : '0 2rem' }}>
          <h2 
            className="gentle-pulse scroll-reveal"
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: isMobile ? '2rem' : isTablet ? '2.5rem' : '3rem',
              fontWeight: 700,
              marginBottom: isMobile ? '2.5rem' : '4rem',
              textAlign: 'center',
              color: '#0f1115',
              background: 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            Our Core Commitments
          </h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(2, 1fr)',
            gap: isMobile ? '1.5rem' : isTablet ? '2rem' : '2.5rem'
          }}>
            {[
              {
                title: 'Safety',
                description: 'We prioritize the safety of our people, aiming for zero incidents and maintaining an industry-leading lost time frequency rate.'
              },
              {
                title: 'Quality',
                description: 'We proactively develop solutions to exceed expectations, ensuring consistency and success in every project.'
              },
              {
                title: 'Sustainability',
                description: 'Beyond sustainable construction, we embrace corporate social responsibility that addresses partners, projects, and communities.'
              },
              {
                title: 'Stewardship',
                description: 'Our culture of giving empowers employees to give back to the community.'
              }
            ].map((value, index) => (
              <div key={index} className="scroll-scale" style={{
                background: '#ffffff',
                borderRadius: '4px',
                padding: isMobile ? '1.5rem' : '2.5rem',
                border: '1px solid rgba(212, 175, 55, 0.2)',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                transition: 'all 0.3s ease',
                cursor: 'default'
              }}
              onMouseEnter={(e) => {
                if (!isMobile) {
                  e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)'
                  e.currentTarget.style.boxShadow = '0 12px 40px rgba(212, 175, 55, 0.15)'
                  e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.5)'
                  e.currentTarget.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                }
              }}
              onMouseLeave={(e) => {
                if (!isMobile) {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)'
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)'
                  e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.2)'
                  e.currentTarget.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                }
              }}>
                <h3 style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: isMobile ? '1.4rem' : isTablet ? '1.6rem' : '1.8rem',
                  fontWeight: 600,
                  marginBottom: isMobile ? '0.8rem' : '1rem',
                  color: '#0f1115',
                  background: 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>
                  {value.title}
                </h3>
                <p style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: isMobile ? '0.9rem' : '1rem',
                  lineHeight: '1.7',
                  color: '#555555'
                }}>
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section 
        className="about-section parallax-section"
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          padding: '6rem 2rem',
          background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0f0f0f 100%)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', padding: isMobile ? '0 1rem' : '0 2rem' }}>
          <h2 
            className="fade-in-up breathe"
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: isMobile ? '2rem' : isTablet ? '2.5rem' : '3rem',
              fontWeight: 700,
              marginBottom: isMobile ? '1.5rem' : '2rem',
              textAlign: 'center',
              color: '#ffffff',
              textShadow: '0 0 20px rgba(212, 175, 55, 0.3), 0 0 40px rgba(212, 175, 55, 0.1)',
              filter: 'drop-shadow(0 0 10px rgba(212, 175, 55, 0.2))'
            }}
          >
            Awards & Recognition
          </h2>
          <p 
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: isMobile ? '1rem' : isTablet ? '1.1rem' : '1.2rem',
              textAlign: 'center',
              color: 'rgba(255,255,255,0.8)',
              marginBottom: isMobile ? '2.5rem' : '4rem',
              maxWidth: '800px',
              margin: '0 auto 2.5rem'
            }}
          >
            We are honored to receive recognition from our colleagues and industry partners. Our awards showcase the quality of our work and the innovation of our processes.
          </p>
          
          {awardsLoading ? (
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: '200px',
              color: '#d4af37'
            }}>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1rem'
              }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  border: '3px solid rgba(212, 175, 55, 0.3)',
                  borderTop: '3px solid #d4af37',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite'
                }}></div>
                <div style={{ color: '#d4af37', fontSize: '1.1rem' }}>Loading awards...</div>
              </div>
            </div>
          ) : awardsError ? (
            <div style={{
              textAlign: 'center',
              padding: '40px 20px',
              color: '#ef4444'
            }}>
              <h3 style={{ marginBottom: '15px', color: '#ef4444' }}>
                Failed to Load Awards
              </h3>
              <p style={{ color: '#fca5a5', marginBottom: '20px' }}>{awardsError}</p>
              <button
                onClick={fetchAwards}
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
          ) : awards.length > 0 ? (
            <div 
              style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
                gap: isMobile ? '1.5rem' : '2rem'
              }}
            >
              {awards.map((award, index) => (
                <div key={award.id || index} style={{
                  background: 'rgba(255,255,255,0.03)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '16px',
                  padding: isMobile ? '1.5rem 1rem' : '2.5rem 2rem',
                  border: '1px solid rgba(255,255,255,0.08)',
                  textAlign: 'center',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  {/* Award Image */}
                  {getAwardImageUrl(award) && (
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '100px',
                      backgroundImage: `url(${getAwardImageUrl(award)})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      opacity: 0.1,
                      zIndex: 0
                    }} />
                  )}
                  
                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{
                      fontFamily: "'Cinzel', serif",
                      fontSize: isMobile ? '2rem' : isTablet ? '2.2rem' : '2.5rem',
                      fontWeight: 700,
                      color: 'rgba(255,230,100,0.9)',
                      marginBottom: isMobile ? '0.8rem' : '1rem'
                    }}>
                      {award.dateReceived ? new Date(award.dateReceived).getFullYear() : 'Award'}
                    </div>
                    <h4 style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: isMobile ? '1rem' : '1.1rem',
                      fontWeight: 600,
                      color: '#ffffff',
                      marginBottom: '0.5rem',
                      lineHeight: '1.3'
                    }}>
                      {award.name || 'Award Recognition'}
                    </h4>
                    <p style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: isMobile ? '0.8rem' : '0.9rem',
                      color: 'rgba(255,255,255,0.6)',
                      marginBottom: '0.5rem'
                    }}>
                      {award.givenBy || 'Industry Recognition'}
                    </p>
                    {award.description && (
                      <p style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: isMobile ? '0.75rem' : '0.8rem',
                        color: 'rgba(255,255,255,0.5)',
                        lineHeight: '1.4',
                        fontStyle: 'italic'
                      }}>
                        {award.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{
              textAlign: 'center',
              padding: '60px 20px',
              color: '#888888'
            }}>
              <h3 style={{ marginBottom: '15px', color: '#cccccc' }}>
                No Awards Available
              </h3>
              <p>
                Awards and recognitions will appear here once they are published.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action Section */}
      <section 
        className="about-section"
        style={{
          minHeight: '60vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '6rem 2rem',
          position: 'relative',
          background: 'linear-gradient(135deg, rgba(255,230,100,0.1) 0%, transparent 100%)'
        }}
      >
        <div style={{ textAlign: 'center', maxWidth: '800px', padding: isMobile ? '0 1rem' : '0 2rem' }}>
          <h2 style={{
            fontFamily: "'Cinzel', serif",
            fontSize: isMobile ? '2rem' : isTablet ? '2.5rem' : '3rem',
            fontWeight: 700,
            marginBottom: isMobile ? '1.5rem' : '2rem',
            color: '#ffffff'
          }}>
            Join Our Team
          </h2>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: isMobile ? '1.1rem' : isTablet ? '1.2rem' : '1.3rem',
            lineHeight: '1.8',
            color: 'rgba(255,255,255,0.9)',
            marginBottom: isMobile ? '2rem' : '3rem'
          }}>
            Our experienced experts are dedicated to excellence. We invite you to be part of our journey in shaping the future of construction.
          </p>
          <button style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: isMobile ? '0.9rem' : '1rem',
            fontWeight: 600,
            letterSpacing: '0.05em',
            padding: isMobile ? '1rem 2rem' : '1.2rem 3rem',
            background: 'rgba(255,230,100,0.1)',
            color: '#ffffff',
            border: '2px solid rgba(255,230,100,0.5)',
            borderRadius: '8px',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            if (!isMobile) {
              e.currentTarget.style.background = 'rgba(255,230,100,0.2)'
              e.currentTarget.style.borderColor = 'rgba(255,230,100,0.8)'
              e.currentTarget.style.transform = 'translateY(-2px)'
            }
          }}
          onMouseLeave={(e) => {
            if (!isMobile) {
              e.currentTarget.style.background = 'rgba(255,230,100,0.1)'
              e.currentTarget.style.borderColor = 'rgba(255,230,100,0.5)'
              e.currentTarget.style.transform = 'translateY(0)'
            }
          }}>
            EXPLORE CAREERS
          </button>
        </div>
      </section>
    </div>
  )
}

