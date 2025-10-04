import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { LanguageSwitcher } from './LanguageSwitcher'

export function Navbar() {
  const { t } = useTranslation()
  const location = useLocation()
  const navigate = useNavigate()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isInWhiteSection, setIsInWhiteSection] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [isTablet, setIsTablet] = useState(false)

  // Mobile and tablet detection
  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth
      setIsMobile(width <= 768)
      setIsTablet(width > 768 && width <= 1024)
    }
    
    checkScreenSize()
    window.addEventListener('resize', checkScreenSize)
    return () => window.removeEventListener('resize', checkScreenSize)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const viewportH = window.innerHeight
      
      // Reduce height when scrolled at all (any section other than top of hero)
      setIsScrolled(scrollY > 50)
      
      // Enhanced detection for white sections
      const isWhiteSection = checkIfInWhiteSection(scrollY, viewportH, location.pathname)
      setIsInWhiteSection(isWhiteSection)
    }

    const checkIfInWhiteSection = (scrollY: number, viewportH: number, pathname: string) => {
      // More accurate detection based on actual section backgrounds
      if (pathname === '/') {
        // Home page: AestheticSection and FeaturedProjects have white backgrounds
        return scrollY > viewportH * 1.5 && scrollY < viewportH * 4
      }
      
      if (pathname === '/about') {
        // About page: Various white sections throughout
        return (scrollY > viewportH * 2 && scrollY < viewportH * 3.5) || 
               (scrollY > viewportH * 5 && scrollY < viewportH * 6.5)
      }
      
      if (pathname === '/services') {
        // Services page: Main services grid has white background
        return scrollY > viewportH * 0.8
      }
      
      if (pathname === '/projects') {
        // Projects page: Projects grid has white background
        return scrollY > viewportH * 0.8
      }
      
      if (pathname === '/consult') {
        // Consult page: Form section has white background
        return scrollY > viewportH * 0.8
      }
      
      return false
    }

    // Check initial state
    handleScroll()

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [location.pathname])

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location.pathname])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobile && isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
      document.body.style.position = 'fixed'
      document.body.style.width = '100%'
    } else {
      document.body.style.overflow = ''
      document.body.style.position = ''
      document.body.style.width = ''
    }
    
    return () => {
      document.body.style.overflow = ''
      document.body.style.position = ''
      document.body.style.width = ''
    }
  }, [isMobile, isMobileMenuOpen])

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element
      if (isMobileMenuOpen && 
          !target.closest('.mobile-menu-container') && 
          !target.closest('.mobile-menu-overlay')) {
        setIsMobileMenuOpen(false)
      }
    }

    if (isMobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isMobileMenuOpen])

  // Responsive sizing
  const headerHeight = isMobile 
    ? (isScrolled ? '60px' : '80px')
    : isTablet
    ? (isScrolled ? '65px' : '85px')
    : (isScrolled ? '70px' : '110px')
  const logoFontSize = isMobile 
    ? (isScrolled ? '1rem' : '1.2rem')
    : isTablet
    ? (isScrolled ? '1.1rem' : '1.3rem')
    : (isScrolled ? '1.3rem' : '1.7rem')
  const menuFontSize = isMobile 
    ? '1rem' 
    : isTablet 
    ? (isScrolled ? '1rem' : '1.2rem')
    : (isScrolled ? '1.1rem' : '1.4rem')
  const menuGap = isMobile 
    ? '20px' 
    : isTablet 
    ? (isScrolled ? '30px' : '40px')
    : (isScrolled ? '50px' : '60px')

  const menuItems = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.about'), path: '/about' },
    { name: 'SERVICES', path: '/services' },
    { name: t('nav.projects'), path: '/projects' },
    { name: t('nav.contact'), path: '/consult' }
  ]

  return (
    <>
      <header
        role="banner"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: headerHeight,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 50,
          background: isInWhiteSection 
            ? 'rgba(255, 255, 255, 0.95)'
            : isScrolled 
              ? 'rgba(15, 17, 21, 0.9)'
              : 'transparent',
          backdropFilter: isInWhiteSection || isScrolled ? 'blur(10px)' : 'none',
          borderBottom: isInWhiteSection 
            ? '1px solid rgba(59, 130, 246, 0.1)'
            : isScrolled 
              ? '1px solid rgba(255, 255, 255, 0.1)' 
              : 'none',
          boxShadow: isInWhiteSection 
            ? '0 4px 20px rgba(0, 0, 0, 0.08)' 
            : isScrolled 
              ? '0 4px 20px rgba(0, 0, 0, 0.3)' 
              : 'none',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
      >
        <nav 
          aria-label="Primary" 
          className="mobile-menu-container"
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between', 
            width: '100%', 
            maxWidth: '1400px', 
            padding: isMobile ? '0 1rem' : isTablet ? '0 1.5rem' : '0 2rem',
            transition: 'padding 0.4s ease'
          }}
        >
          {/* Logo */}
          <Link 
            to="/" 
            style={{
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: isMobile ? '8px' : isTablet ? '10px' : '12px',
              transition: 'all 0.4s ease'
            }}
          >
            <img 
              src="/logo-500.webp" 
              alt="ELZAHY GROUP Logo"
              style={{
                width: isMobile 
                  ? (isScrolled ? '35px' : '40px')
                  : isTablet
                  ? (isScrolled ? '38px' : '42px')
                  : (isScrolled ? '45px' : '55px'),
                height: isMobile 
                  ? (isScrolled ? '35px' : '40px')
                  : isTablet
                  ? (isScrolled ? '38px' : '42px')
                  : (isScrolled ? '45px' : '55px'),
                objectFit: 'contain',
                filter: isInWhiteSection 
                  ? 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.15))'
                  : 'drop-shadow(0 2px 8px rgba(212, 175, 55, 0.4))',
                transition: 'all 0.4s ease',
                transform: 'translateZ(0)'
              }}
            />
            <div style={{
              fontFamily: "'Cinzel', serif",
              fontSize: logoFontSize,
              fontWeight: 600,
              color: isInWhiteSection 
                ? 'var(--neutral-dark)'
                : 'var(--primary-accent)',
              letterSpacing: '0.05em',
              transition: 'all 0.4s ease',
              display: 'block'
            }}>
              ELZAHY GROUP
            </div>
          </Link>
          
          {/* Desktop Menu */}
          {!isMobile && (
            <ul 
              style={{ 
                display: 'flex', 
                gap: menuGap, 
                listStyle: 'none', 
                margin: 0, 
                padding: 0,
                alignItems: 'center',
                transition: 'gap 0.4s ease'
              }}
            >
              {menuItems.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    style={{
                      textDecoration: 'none',
                      color: isInWhiteSection 
                        ? (location.pathname === item.path ? 'var(--primary-accent)' : 'var(--neutral-dark)')
                        : (location.pathname === item.path ? 'var(--gold-accent)' : 'var(--color-text)'),
                      opacity: location.pathname === item.path ? 1 : 0.85,
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: menuFontSize,
                      fontWeight: 500,
                      letterSpacing: location.pathname === item.path ? '0.12em' : '0.08em',
                      textShadow: location.pathname === item.path 
                        ? (isInWhiteSection 
                            ? '0 2px 8px var(--shadow-primary)' 
                            : '0 2px 8px var(--shadow-gold)')
                        : 'none',
                      position: 'relative'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.opacity = '1'
                      e.currentTarget.style.transform = 'translateY(-2px)'
                      e.currentTarget.style.letterSpacing = '0.12em'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = location.pathname === item.path ? '1' : '0.85'
                      e.currentTarget.style.transform = 'translateY(0)'
                      e.currentTarget.style.letterSpacing = location.pathname === item.path ? '0.12em' : '0.08em'
                    }}
                  >
                    {item.name}
                    {/* Active indicator */}
                    {location.pathname === item.path && (
                      <div style={{
                        position: 'absolute',
                        bottom: '-8px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '6px',
                        height: '6px',
                        background: isInWhiteSection ? 'var(--primary-accent)' : 'var(--gold-accent)',
                        borderRadius: 'var(--radius-sm)',
                        boxShadow: isInWhiteSection 
                          ? '0 0 10px var(--shadow-primary)'
                          : '0 0 10px var(--shadow-gold)'
                      }} />
                    )}
                  </Link>
                </li>
              ))}
              <li>
                <LanguageSwitcher variant="navbar" />
              </li>
            </ul>
          )}

          {/* Mobile Burger Menu Button */}
          {isMobile && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                setIsMobileMenuOpen(!isMobileMenuOpen)
              }}
              onTouchStart={(e) => {
                e.stopPropagation()
              }}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '8px',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
                alignItems: 'center',
                justifyContent: 'center',
                width: '40px',
                height: '40px',
                borderRadius: '6px',
                transition: 'all 0.3s ease',
                WebkitTapHighlightColor: 'transparent',
                touchAction: 'manipulation'
              }}
              aria-label="Toggle mobile menu"
            >
              <div style={{
                width: '24px',
                height: '2px',
                background: isInWhiteSection ? 'var(--neutral-dark)' : 'var(--color-text)',
                transition: 'all 0.3s ease',
                transform: isMobileMenuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none'
              }} />
              <div style={{
                width: '24px',
                height: '2px',
                background: isInWhiteSection ? 'var(--neutral-dark)' : 'var(--color-text)',
                transition: 'all 0.3s ease',
                opacity: isMobileMenuOpen ? 0 : 1
              }} />
              <div style={{
                width: '24px',
                height: '2px',
                background: isInWhiteSection ? 'var(--neutral-dark)' : 'var(--color-text)',
                transition: 'all 0.3s ease',
                transform: isMobileMenuOpen ? 'rotate(-45deg) translate(7px, -6px)' : 'none'
              }} />
            </button>
          )}
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobile && isMobileMenuOpen && (
        <div 
          className="mobile-menu-overlay"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            zIndex: 60,
            animation: 'fadeIn 0.3s ease'
          }}
          onClick={(e) => {
            // Only close if clicking the overlay background, not the menu content
            if (e.target === e.currentTarget) {
              setIsMobileMenuOpen(false)
            }
          }}
        >
          <div 
            className="mobile-menu-content"
            style={{
              position: 'absolute',
              top: headerHeight,
              left: 0,
              right: 0,
              background: isInWhiteSection 
                ? 'rgba(255, 255, 255, 0.98)'
                : 'rgba(15, 17, 21, 0.98)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
              padding: '2rem 1rem',
              animation: 'slideDown 0.3s ease'
            }}
          >
            <ul style={{
              listStyle: 'none',
              margin: 0,
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem'
            }}>
              {menuItems.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      setIsMobileMenuOpen(false)
                      // Navigate after a short delay to ensure smooth menu close
                      setTimeout(() => {
                        navigate(item.path)
                        window.scrollTo(0, 0)
                      }, 150)
                    }}
                    style={{
                      textDecoration: 'none',
                      color: isInWhiteSection 
                        ? (location.pathname === item.path ? 'var(--primary-accent)' : 'var(--neutral-dark)')
                        : (location.pathname === item.path ? 'var(--gold-accent)' : 'var(--color-text)'),
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '1.2rem',
                      fontWeight: 500,
                      letterSpacing: '0.08em',
                      display: 'flex',
                      alignItems: 'center',
                      padding: '1rem 0',
                      borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                      transition: 'all 0.3s ease',
                      position: 'relative',
                      cursor: 'pointer',
                      WebkitTapHighlightColor: 'transparent',
                      touchAction: 'manipulation',
                      minHeight: '48px'
                    }}
                  >
                    {item.name}
                    {location.pathname === item.path && (
                      <div style={{
                        position: 'absolute',
                        left: '-1rem',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: '4px',
                        height: '20px',
                        background: isInWhiteSection ? 'var(--primary-accent)' : 'var(--gold-accent)',
                        borderRadius: '2px'
                      }} />
                    )}
                  </Link>
                </li>
              ))}
              <li style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
                <LanguageSwitcher variant="dropdown" />
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* Add CSS animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideDown {
          from { 
            opacity: 0;
            transform: translateY(-20px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  )
}