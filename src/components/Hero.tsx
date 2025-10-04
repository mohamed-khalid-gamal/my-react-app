import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ResponsiveImage } from './ResponsiveImage'

const HERO_IMG = '/hero.webp'
const MOBILE_HERO_IMG = '/gallery/WhatsApp Image 2025-10-04 at 19.26.24_27ef1c03.jpg'

interface Props {
  scrollProgress?: number
}

export function Hero() {
  const { t } = useTranslation()
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])
  useEffect(() => {
    // Scroll reveal observer with better mobile detection
    const observerOptions = {
      threshold: isMobile ? 0.1 : 0.3, // Lower threshold for mobile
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

    // Fallback: reveal elements after a delay if intersection observer doesn't work
    const fallbackTimer = setTimeout(() => {
      scrollElements.forEach((el) => {
        if (!el.classList.contains('revealed')) {
          el.classList.add('revealed')
        }
      })
    }, 2000)

    return () => {
      observer.disconnect()
      clearTimeout(fallbackTimer)
    }
  }, [isMobile]) // Add isMobile dependency
  
  return (
    <section role="region" aria-labelledby="hero-title" style={{ position: 'relative', minHeight: '100vh', color: 'var(--color-text)', overflow: 'hidden' }}>
      <style>
        {`
          .scroll-reveal {
            opacity: 0;
            transform: translateY(40px);
            transition: all 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            transition-delay: 0.2s;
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
          
          @keyframes bounce {
            0%, 20%, 50%, 80%, 100% {
              transform: translateX(-50%) translateY(0);
            }
            40% {
              transform: translateX(-50%) translateY(-10px);
            }
            60% {
              transform: translateX(-50%) translateY(-5px);
            }
          }
          
          /* Mobile buttons should show immediately */
          @media (max-width: 768px) {
            .mobile-buttons {
              opacity: 1 !important;
              transform: translateY(0) !important;
            }
          }
        `}
      </style>
      {/* Background image - desktop uses hero.webp, mobile/tablet uses WhatsApp image */}
      <ResponsiveImage
        src={isMobile ? MOBILE_HERO_IMG : HERO_IMG}
        alt="ELZAHY GROUP Construction Excellence"
        loading="eager"
        sizes="100vw"
        style={{
          position: 'absolute',
          inset: 0,
          objectFit: isMobile ? 'contain' : 'cover',
          objectPosition: isMobile ? 'center' : 'center',
          width: '100%',
          height: '100%'
        }}
      />
      
      {/* Gradual black overlay covering only bottom 15% - applies to both desktop and mobile */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to bottom, transparent 0%, transparent 85%, rgba(0, 0, 0, 0.1) 87%, rgba(0, 0, 0, 0.3) 90%, rgba(0, 0, 0, 0.5) 92%, rgba(0, 0, 0, 0.7) 94%, rgba(0, 0, 0, 0.85) 96%, rgba(0, 0, 0, 0.95) 98%, rgba(0, 0, 0, 1) 100%)',
        pointerEvents: 'none',
        zIndex: 1
      }} />
      


      {/* Hero Content */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        height: '100vh',
        display: 'flex',
        alignItems: isMobile ? 'flex-end' : 'flex-end',
        justifyContent: 'flex-start',
        padding: isMobile ? '2rem 1rem 4rem' : '4rem 2rem 6rem',
        textAlign: 'left'
      }}>
        <div style={{
          maxWidth: isMobile ? '100%' : '800px',
          width: '100%'
        }}>
          {/* Subtitle */}
          <p 
            className="scroll-reveal"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: isMobile ? '1.1rem' : '1.8rem',
              color: '#ffffff',
              margin: '0 0 2.5rem 0',
              opacity: 0.95,
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.8)',
              letterSpacing: '0.05em',
              lineHeight: 1.3,
              maxWidth: isMobile ? '100%' : '600px'
            }}
          >
            {t('hero.subtitle')}
          </p>
          
          {/* CTA Buttons */}
          <div 
            className={isMobile ? 'scroll-reveal mobile-buttons' : 'scroll-reveal'}
            style={{
              display: 'flex',
              gap: isMobile ? '1rem' : '2.5rem',
              justifyContent: 'flex-start',
              flexWrap: 'wrap',
              marginTop: '2rem'
            }}
          >
            <Link
              to="/projects"
              style={{
                display: 'inline-block',
                padding: isMobile ? '10px 20px' : '14px 28px',
                background: 'linear-gradient(135deg, #d4af37 0%, #f4d03f 100%)',
                color: '#000000',
                textDecoration: 'none',
                borderRadius: '8px',
                fontFamily: "'Inter', sans-serif",
                fontSize: isMobile ? '0.85rem' : '0.95rem',
                fontWeight: 700,
                letterSpacing: '0.05em',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(212, 175, 55, 0.4)',
                border: 'none',
                cursor: 'pointer',
                textTransform: 'uppercase'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)'
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(212, 175, 55, 0.7)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(212, 175, 55, 0.5)'
              }}
            >
              {t('hero.ctaProjects')}
            </Link>
            
            <Link
              to="/consult"
              style={{
                display: 'inline-block',
                padding: isMobile ? '14px 28px' : '18px 36px',
                background: 'transparent',
                color: '#ffffff',
                textDecoration: 'none',
                borderRadius: '10px',
                fontFamily: "'Inter', sans-serif",
                fontSize: isMobile ? '1rem' : '1.1rem',
                fontWeight: 700,
                letterSpacing: '0.05em',
                transition: 'all 0.3s ease',
                border: '2px solid rgba(255, 255, 255, 0.9)',
                cursor: 'pointer',
                textTransform: 'uppercase'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)'
                e.currentTarget.style.borderColor = '#ffffff'
                e.currentTarget.style.transform = 'translateY(-3px)'
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(255, 255, 255, 0.2)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.9)'
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {t('hero.ctaConsultation')}
            </Link>
          </div>
          
          {/* Scroll Indicator */}
          <div 
            className="scroll-reveal"
            style={{
              position: 'absolute',
              bottom: isMobile ? '2rem' : '3rem',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.5rem',
              color: '#ffffff',
              opacity: 0.8,
              animation: 'bounce 2s infinite'
            }}
          >
            <span style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.8rem',
              letterSpacing: '0.1em'
            }}>
              SCROLL
            </span>
            <div style={{
              width: '1px',
              height: '30px',
              background: 'linear-gradient(to bottom, #ffffff, transparent)'
            }} />
          </div>
        </div>
      </div>
      
    </section>
  )
}


