import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export function Footer() {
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

  return (
    <footer style={{
      background: 'linear-gradient(135deg, #0f1115 0%, #1a1a1a 50%, #0f1115 100%)',
      color: '#ffffff',
      padding: isMobile ? '3rem 1rem 2rem' : '4rem 2rem 2rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Golden aurora background effect */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '100%',
        background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, rgba(255, 215, 0, 0.05) 50%, rgba(212, 175, 55, 0.1) 100%)',
        pointerEvents: 'none',
        zIndex: 0
      }} />
      
      {/* Floating golden particles */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '10%',
        width: '4px',
        height: '4px',
        background: 'radial-gradient(circle, rgba(212, 175, 55, 0.8) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 6s ease-in-out infinite',
        zIndex: 1
      }} />
      <div style={{
        position: 'absolute',
        top: '60%',
        right: '15%',
        width: '6px',
        height: '6px',
        background: 'radial-gradient(circle, rgba(255, 215, 0, 0.6) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 8s ease-in-out infinite reverse',
        zIndex: 1
      }} />
      <div style={{
        position: 'absolute',
        top: '40%',
        left: '80%',
        width: '3px',
        height: '3px',
        background: 'radial-gradient(circle, rgba(212, 175, 55, 0.7) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 10s ease-in-out infinite 2s',
        zIndex: 1
      }} />

      <div style={{ maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        {/* Main footer content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: isMobile ? '2rem' : '3rem',
          marginBottom: isMobile ? '2rem' : '3rem'
        }}>
          {/* Company Info */}
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '1.5rem'
            }}>
              <img 
                src="/logo-500.webp" 
                alt="ELZAHY GROUP Logo"
                style={{
                  width: '50px',
                  height: '50px',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 0 10px rgba(212, 175, 55, 0.4))'
                }}
              />
              <h3 style={{
                fontFamily: "'Cinzel', serif",
                fontSize: isMobile ? '1.2rem' : '1.5rem',
                fontWeight: 700,
                background: 'linear-gradient(135deg, #D4AF37 0%, #FFD700 50%, #B8860B 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                margin: 0,
                textShadow: '0 0 15px rgba(212, 175, 55, 0.3)'
              }}>
                {t('footer.company.name')}
              </h3>
            </div>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              lineHeight: 1.6,
              color: 'rgba(255,255,255,0.8)',
              marginBottom: '1.5rem'
            }}>
              {t('footer.company.description')}
            </p>
            <div style={{
              display: 'flex',
              gap: '1rem',
              flexWrap: 'wrap'
            }}>
              <a 
                href="https://linkedin.com/company/elzahy-group" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{
                  display: 'inline-block',
                  color: '#D4AF37',
                  textDecoration: 'none',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.9rem',
                  transition: 'all 0.3s ease',
                  padding: '0.5rem 1rem',
                  background: 'rgba(212, 175, 55, 0.1)',
                  borderRadius: '5px',
                  border: '1px solid rgba(212, 175, 55, 0.2)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(212, 175, 55, 0.2)'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(212, 175, 55, 0.1)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                LinkedIn
              </a>
              <a 
                href="https://www.facebook.com/p/ELZAHY-GROUP-61559425514432/" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{
                  display: 'inline-block',
                  color: '#D4AF37',
                  textDecoration: 'none',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.9rem',
                  transition: 'all 0.3s ease',
                  padding: '0.5rem 1rem',
                  background: 'rgba(212, 175, 55, 0.1)',
                  borderRadius: '5px',
                  border: '1px solid rgba(212, 175, 55, 0.2)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(212, 175, 55, 0.2)'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(212, 175, 55, 0.1)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                Facebook
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{
              fontFamily: "'Cinzel', serif",
              fontSize: '1.3rem',
              fontWeight: 600,
              color: '#D4AF37',
              marginBottom: '1.5rem',
              textShadow: '0 0 10px rgba(212, 175, 55, 0.3)'
            }}>
              {t('footer.links.quickLinks')}
            </h4>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {[
                { name: t('nav.home'), path: '/' },
                { name: t('nav.about'), path: '/about' },
                { name: t('footer.services'), path: '/services' },
                { name: t('nav.projects'), path: '/projects' },
                { name: t('footer.consultation'), path: '/consult' }
              ].map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  style={{
                    color: 'rgba(255,255,255,0.8)',
                    textDecoration: 'none',
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '1.1rem',
                    transition: 'all 0.3s ease',
                    padding: '0.3rem 0',
                    borderBottom: '1px solid transparent'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#D4AF37'
                    e.currentTarget.style.borderBottomColor = 'rgba(212, 175, 55, 0.5)'
                    e.currentTarget.style.transform = 'translateX(5px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.8)'
                    e.currentTarget.style.borderBottomColor = 'transparent'
                    e.currentTarget.style.transform = 'translateX(0)'
                  }}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div>
            <h4 style={{
              fontFamily: "'Cinzel', serif",
              fontSize: '1.3rem',
              fontWeight: 600,
              color: '#D4AF37',
              marginBottom: '1.5rem',
              textShadow: '0 0 10px rgba(212, 175, 55, 0.3)'
            }}>
              {t('footer.ourServices')}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {[
                t('footer.servicesList.residential'),
                t('footer.servicesList.government'),
                t('footer.servicesList.mechanical'),
                t('footer.servicesList.electrical'),
                t('footer.servicesList.marine'),
                t('footer.servicesList.roads'),
                t('footer.servicesList.canals'),
                t('footer.servicesList.infrastructure')
              ].map((service) => (
                <span
                  key={service}
                  style={{
                    color: 'rgba(255,255,255,0.7)',
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '1rem',
                    padding: '0.2rem 0',
                    borderLeft: '2px solid transparent',
                    paddingLeft: '0.5rem',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#D4AF37'
                    e.currentTarget.style.borderLeftColor = 'rgba(212, 175, 55, 0.5)'
                    e.currentTarget.style.transform = 'translateX(5px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.7)'
                    e.currentTarget.style.borderLeftColor = 'transparent'
                    e.currentTarget.style.transform = 'translateX(0)'
                  }}
                >
                  {service}
                </span>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 style={{
              fontFamily: "'Cinzel', serif",
              fontSize: '1.3rem',
              fontWeight: 600,
              color: '#D4AF37',
              marginBottom: '1.5rem',
              textShadow: '0 0 10px rgba(212, 175, 55, 0.3)'
            }}>
              {t('footer.contactInfo')}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <a
                href="https://maps.app.goo.gl/TRmPgHR1DZDKULCAA"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.8rem',
                  padding: '0.8rem',
                  background: 'rgba(212, 175, 55, 0.08)',
                  borderRadius: '5px',
                  border: '1px solid rgba(212, 175, 55, 0.2)',
                  transition: 'all 0.3s ease',
                  textDecoration: 'none',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(212, 175, 55, 0.15)'
                  e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.4)'
                  e.currentTarget.style.transform = 'translateX(4px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(212, 175, 55, 0.08)'
                  e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.2)'
                  e.currentTarget.style.transform = 'translateX(0)'
                }}
              >
                <div>
                  <div style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.9rem',
                    color: '#D4AF37',
                    fontWeight: 600
                  }}>
                    Location
                  </div>
                  <div style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '1rem',
                    color: 'rgba(255,255,255,0.8)'
                  }}>
                    Sheraton, Egypt
                  </div>
                </div>
              </a>

              <a
                href="mailto:info@elzahygroup.com"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.8rem',
                  padding: '0.8rem',
                  background: 'rgba(212, 175, 55, 0.08)',
                  borderRadius: '5px',
                  border: '1px solid rgba(212, 175, 55, 0.2)',
                  transition: 'all 0.3s ease',
                  textDecoration: 'none',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(212, 175, 55, 0.15)'
                  e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.4)'
                  e.currentTarget.style.transform = 'translateX(4px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(212, 175, 55, 0.08)'
                  e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.2)'
                  e.currentTarget.style.transform = 'translateX(0)'
                }}
              >
                <div>
                  <div style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.9rem',
                    color: '#D4AF37',
                    fontWeight: 600
                  }}>
                    Email
                  </div>
                  <div style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '1rem',
                    color: 'rgba(255,255,255,0.8)'
                  }}>
                    info@elzahygroup.com
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div style={{
          borderTop: '1px solid rgba(212, 175, 55, 0.2)',
          paddingTop: '2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          alignItems: 'center',
          textAlign: 'center',
          position: 'relative'
        }}>
          <div style={{
            display: 'flex',
            gap: '2rem',
            flexWrap: 'wrap',
            justifyContent: 'center'
          }}>
            <Link
              to="/privacy-policy"
              style={{
                color: 'rgba(255,255,255,0.6)',
                textDecoration: 'none',
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.9rem',
                transition: 'color 0.3s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#D4AF37'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
            >
              {t('footer.privacy')}
            </Link>
            <Link
              to="/terms-conditions"
              style={{
                color: 'rgba(255,255,255,0.6)',
                textDecoration: 'none',
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.9rem',
                transition: 'color 0.3s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#D4AF37'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
            >
              {t('footer.terms')}
            </Link>
          </div>
          
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '1rem',
            color: 'rgba(255,255,255,0.6)',
            margin: 0
          }}>
            {t('footer.copyright')}
          </p>
        </div>

        {/* Development Credit - Subtle and accessible */}
        <a
          href="https://www.linkedin.com/company/108856925"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            position: 'absolute',
            bottom: '1rem',
            right: '1rem',
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.7rem',
            color: 'rgba(255, 255, 255, 0.1)',
            textDecoration: 'none',
            transition: 'all 0.3s ease',
            padding: '0.3rem 0.5rem',
            borderRadius: '3px',
            background: 'rgba(0, 0, 0, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            zIndex: 10,
            // Ensure it's accessible even when transparent
            minWidth: '44px',
            minHeight: '44px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)'
            e.currentTarget.style.background = 'rgba(0, 0, 0, 0.3)'
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)'
            e.currentTarget.style.transform = 'scale(1.05)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = 'rgba(255, 255, 255, 0.1)'
            e.currentTarget.style.background = 'rgba(0, 0, 0, 0.1)'
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)'
            e.currentTarget.style.transform = 'scale(1)'
          }}
          onFocus={(e) => {
            e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)'
            e.currentTarget.style.background = 'rgba(0, 0, 0, 0.3)'
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)'
            e.currentTarget.style.outline = '2px solid rgba(212, 175, 55, 0.5)'
            e.currentTarget.style.outlineOffset = '2px'
          }}
          onBlur={(e) => {
            e.currentTarget.style.color = 'rgba(255, 255, 255, 0.1)'
            e.currentTarget.style.background = 'rgba(0, 0, 0, 0.1)'
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)'
            e.currentTarget.style.outline = 'none'
          }}
          aria-label="Development by Hive tech work - Opens LinkedIn company page"
          title="Development by Hive tech work"
        >
          Development by Hive tech work
        </a>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          25% { transform: translateY(-10px) rotate(1deg); }
          50% { transform: translateY(-5px) rotate(0deg); }
          75% { transform: translateY(-15px) rotate(-1deg); }
        }
      `}</style>
    </footer>
  )
}
