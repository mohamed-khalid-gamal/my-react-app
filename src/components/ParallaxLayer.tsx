import React from 'react'
import { useParallax } from '../hooks/useParallax'

type Props = { image: string; speed?: number; opacity?: number; style?: React.CSSProperties }
export function ParallaxLayer({ image, speed = 0.15, opacity = 1, style }: Props) {
  const ref = useParallax(speed) as React.MutableRefObject<HTMLDivElement | null>
  return (
    <div
      ref={ref}
      className="parallax-element"
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center', opacity, willChange: 'transform', ...style }}
    />
  )
}
