import React, { useEffect, useRef, useState } from 'react'

export function SlidingPanel() {
  const panelRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const viewportH = window.innerHeight
      
      // Show panel when starting to scroll from hero to second section
      if (scrollY > viewportH * 0.8) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Check initial state
    
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div
      ref={panelRef}
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: '50%',
        height: '100%',
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'none',
        WebkitBackdropFilter: 'none',
        borderRight: '1px solid rgba(255, 255, 255, 0.15)',
        zIndex: 15,
        transform: isVisible ? 'translateX(0%)' : 'translateX(-100%)',
        opacity: isVisible ? 1 : 0,
        transition: 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.8s ease',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '3rem',
        pointerEvents: isVisible ? 'auto' : 'none'
      }}
    >
      <div style={{ textAlign: 'center', width: '100%', maxWidth: '450px' }}>
        <h3 
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: '2.5rem',
            fontWeight: 700,
            color: '#ffffff',
            marginBottom: '1.5rem',
            letterSpacing: '0.05em',
            textShadow: '0 4px 20px rgba(0,0,0,0.5)'
          }}
        >
          OUR SERVICES
        </h3>
        
        <div style={{
          width: '80px',
          height: '2px',
          background: 'linear-gradient(90deg, rgba(255,230,100,0.8), rgba(255,255,255,0.4))',
          margin: '0 auto 2rem'
        }} />
        
        <p 
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '1.15rem',
            color: 'rgba(255,255,255,0.9)',
            lineHeight: '1.8',
            marginBottom: '2rem',
            fontWeight: 400
          }}
        >
          Comprehensive construction solutions tailored to bring your vision to life with precision, innovation, and excellence.
        </p>

        <ul style={{
          listStyle: 'none',
          padding: 0,
          margin: 0,
          textAlign: 'left'
        }}>
          {[
            'Commercial Construction',
            'Residential Projects',
            'Infrastructure Development',
            'Renovation & Restoration'
          ].map((service, index) => (
            <li 
              key={index}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.95rem',
                color: 'rgba(255,255,255,0.85)',
                marginBottom: '0.8rem',
                paddingLeft: '1.5rem',
                position: 'relative',
                letterSpacing: '0.02em',
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateX(0)' : 'translateX(-20px)',
                transition: `all 0.6s ease ${index * 0.1}s`
              }}
            >
              <span style={{
                position: 'absolute',
                left: 0,
                top: '50%',
                transform: 'translateY(-50%)',
                width: '6px',
                height: '6px',
                background: 'rgba(255,230,100,0.8)',
                borderRadius: '50%'
              }} />
              {service}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

