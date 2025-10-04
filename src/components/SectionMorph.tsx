import React, { useEffect, useRef } from 'react'

interface Props {
  scrollProgress: number
  isTransitioning: boolean
}

export function SectionMorph({ scrollProgress, isTransitioning }: Props) {
  const morphRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    if (morphRef.current) {
      // Remove all dimming effects - keep opacity at 0
      morphRef.current.style.opacity = '0'
      morphRef.current.style.backdropFilter = 'none'
      morphRef.current.style.background = 'transparent'
    }
  }, [scrollProgress, isTransitioning])

  return (
    <div
      ref={morphRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 45, // Between Navbar (50) and sections (0-10)
        pointerEvents: 'none',
        opacity: 0,
        backdropFilter: 'brightness(1)',
        background: 'transparent',
        transition: 'opacity 0.1s ease, backdrop-filter 0.1s ease, background 0.1s ease',
        willChange: 'opacity, backdrop-filter, background'
      }}
    />
  )
}

