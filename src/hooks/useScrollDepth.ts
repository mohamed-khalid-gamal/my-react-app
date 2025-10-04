import { useEffect, useRef, useState } from 'react'

export function useScrollDepth(depth: number = 1) {
  const ref = useRef<HTMLElement | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect()
        const viewportH = window.innerHeight
        
        // Check if element is in viewport
        const inView = rect.top < viewportH && rect.bottom > 0
        setIsVisible(inView)
        
        // Calculate scroll progress relative to viewport
        const scrollProgress = Math.max(0, Math.min(1, (viewportH - rect.top) / (viewportH + rect.height)))
        
        // Create depth effect: elements further back move slower
        const depthMultiplier = 1 / depth
        const translateY = (scrollProgress - 0.5) * 100 * depthMultiplier
        const scale = 1 + (scrollProgress * 0.05 * depth) // Subtle scale for depth
        
        el.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`
        el.style.opacity = '1' // Keep opacity at 1 - no dimming
        
        raf = 0
      })
    }
    
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [depth])
  
  return { ref, isVisible }
}

