import { useEffect, useRef, useState } from 'react'

export function useScrollSnap() {
  const [currentSection, setCurrentSection] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [hasSnappedOnce, setHasSnappedOnce] = useState(false)
  const lastScrollY = useRef(0)
  const scrollVelocity = useRef(0)
  const scrollTimeout = useRef<number | undefined>(undefined)

  useEffect(() => {
    let raf = 0
    let lastTime = Date.now()

    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        const scrollY = window.scrollY
        const viewportH = window.innerHeight
        const currentTime = Date.now()
        const deltaTime = currentTime - lastTime
        
        // Calculate scroll velocity
        const delta = scrollY - lastScrollY.current
        scrollVelocity.current = delta / (deltaTime || 1)
        lastScrollY.current = scrollY
        lastTime = currentTime

        // Calculate which section we're in (0 = hero, 1 = transition, 2 = aesthetic)
        const section = Math.floor(scrollY / viewportH)
        const sectionProgress = (scrollY % viewportH) / viewportH

        setCurrentSection(section)
        setScrollProgress(sectionProgress)

        // Detect if we're in transition zone (between sections)
        if (sectionProgress > 0.2 && sectionProgress < 0.8 && section === 0) {
          setIsTransitioning(true)
        } else {
          setIsTransitioning(false)
        }

        // Clear scroll timeout
        if (scrollTimeout.current) {
          clearTimeout(scrollTimeout.current)
        }

        // Only snap once from section 0 to section 1, then disable snapping
        if (!hasSnappedOnce && section === 0 && sectionProgress > 0.3) {
          // User is scrolling from hero to second section - enable one-time snap
          scrollTimeout.current = window.setTimeout(() => {
            const targetScroll = Math.round(scrollY / viewportH) * viewportH
            if (Math.abs(scrollY - targetScroll) > 10) {
              window.scrollTo({
                top: targetScroll,
                behavior: 'smooth'
              })
              setHasSnappedOnce(true) // Disable snapping after first use
            }
          }, 500)
        }

        raf = 0
      })
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current)
    }
  }, [])

  return { currentSection, scrollProgress, isTransitioning, scrollVelocity: scrollVelocity.current }
}

