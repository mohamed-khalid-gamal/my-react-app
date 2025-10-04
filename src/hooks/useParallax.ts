import { useEffect, useRef } from 'react'

export function useParallax<T extends HTMLElement = HTMLDivElement>(speed: number = 0.2) {
  const ref = useRef<T | null>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect()
        const viewportH = window.innerHeight || 1
        const progress = (viewportH - rect.top) / (viewportH + rect.height)
        const clamped = Math.max(0, Math.min(1, progress))
        const y = (clamped - 0.5) * 2 * 40 * speed // up to ~40px scaled by speed
        el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`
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
  }, [speed])
  return ref
}
