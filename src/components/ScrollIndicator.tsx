import React, { useEffect, useState } from 'react'

export function ScrollIndicator() {
  const [isVisible, setIsVisible] = useState(true)
  
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const viewportH = window.innerHeight
      
      // Hide when scrolled past first section
      if (scrollY > viewportH * 0.3) {
        setIsVisible(false)
      } else {
        setIsVisible(true)
      }
    }
    
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  const handleClick = () => {
    const viewportH = window.innerHeight
    const start = window.scrollY
    const target = viewportH
    const duration = 1250 // 1.25 seconds as requested
    let startTime: number | null = null
    
    // Disable CSS scroll-behavior AND scroll-snap temporarily
    const html = document.documentElement
    const originalScrollBehavior = html.style.scrollBehavior
    const originalScrollSnapType = html.style.scrollSnapType
    html.style.scrollBehavior = 'auto'
    html.style.scrollSnapType = 'none'
    
    // Custom easing: gentle start, fast middle, very slow end
    const customEase = (t: number) => {
      // Ease-in-out with extra deceleration at the end
      if (t < 0.5) {
        // First half: ease-in (gentle start, speed up)
        return 2 * t * t
      } else {
        // Second half: stronger ease-out (fast to very slow)
        return 1 - Math.pow(-2 * t + 2, 4) / 2
      }
    }
    
    const animateScroll = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = customEase(progress)
      
      const currentPosition = start + (target - start) * eased
      window.scrollTo(0, currentPosition)
      
      if (progress < 1) {
        requestAnimationFrame(animateScroll)
      } else {
        // Restore original behaviors after animation completes
        html.style.scrollBehavior = originalScrollBehavior
        html.style.scrollSnapType = originalScrollSnapType
      }
    }
    
    requestAnimationFrame(animateScroll)
  }
  
  return (
    <button
      onClick={handleClick}
      aria-label="Scroll to next section"
      style={{
        position: 'fixed',
        bottom: '32px',
        right: '32px',
        width: '36px',
        height: '36px',
        background: 'rgba(255, 255, 255, 0.08)',
        backdropFilter: 'none',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        borderRadius: '50%',
        cursor: 'pointer',
        zIndex: 40,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.4s ease',
        opacity: isVisible ? 0.6 : 0,
        pointerEvents: isVisible ? 'auto' : 'none',
        transform: isVisible ? 'translateY(0)' : 'translateY(20px)'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)'
        e.currentTarget.style.opacity = '1'
        e.currentTarget.style.transform = 'translateY(3px)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)'
        e.currentTarget.style.opacity = '0.6'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          color: '#ffffff',
          animation: 'bounce 3s infinite'
        }}
      >
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
      
      <style>{`
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(3px);
          }
        }
      `}</style>
    </button>
  )
}

