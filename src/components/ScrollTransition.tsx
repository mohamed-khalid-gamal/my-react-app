import React, { useEffect, useRef } from 'react'

export function ScrollTransition() {
  const transitionRef = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        if (!transitionRef.current) return
        
        const scrollY = window.scrollY
        const viewportH = window.innerHeight
        const progress = Math.min(1, scrollY / viewportH)
        
        // Fade out transition as we scroll
        transitionRef.current.style.opacity = (1 - progress * 2).toString()
        
        raf = 0
      })
    }
    
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])
  
  return (
    <div
      ref={transitionRef}
      style={{
        position: 'fixed',
        top: '100vh',
        left: 0,
        right: 0,
        height: '100vh',
        background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.3) 50%, transparent 100%)',
        pointerEvents: 'none',
        zIndex: 5,
        transition: 'opacity 0.3s ease'
      }}
    />
  )
}

