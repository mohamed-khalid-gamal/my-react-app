/**
 * Website Loader Component
 * Shows loading animation on initial website load
 */

import { useEffect, useState } from 'react'

interface WebsiteLoaderProps {
  onLoadComplete: () => void
}

export function WebsiteLoader({ onLoadComplete }: WebsiteLoaderProps) {
  const [progress, setProgress] = useState(0)
  const [loadingText, setLoadingText] = useState('Loading...')

  useEffect(() => {
    const loadingTexts = [
      'Loading ELZAHY GROUP...',
      'Preparing your experience...',
      'Almost ready...',
      'Welcome!'
    ]

    let currentTextIndex = 0
    let progressValue = 0

    const progressInterval = setInterval(() => {
      progressValue += Math.random() * 15 + 5 // Random increment between 5-20
      
      if (progressValue >= 100) {
        progressValue = 100
        setProgress(100)
        setLoadingText('Welcome!')
        
        setTimeout(() => {
          onLoadComplete()
        }, 500)
        
        clearInterval(progressInterval)
      } else {
        setProgress(progressValue)
        
        // Update text based on progress
        const textIndex = Math.floor((progressValue / 100) * (loadingTexts.length - 1))
        if (textIndex !== currentTextIndex && textIndex < loadingTexts.length) {
          currentTextIndex = textIndex
          setLoadingText(loadingTexts[textIndex])
        }
      }
    }, 100)

    return () => clearInterval(progressInterval)
  }, [onLoadComplete])

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'linear-gradient(135deg, #0f1115 0%, #1a1a1a 50%, #0f1115 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      color: '#ffffff'
    }}>
      {/* Logo */}
      <div style={{
        marginBottom: '40px',
        textAlign: 'center'
      }}>
        <div style={{
          width: '120px',
          height: '120px',
          margin: '0 auto 20px',
          background: 'linear-gradient(135deg, #D4AF37 0%, #FFD700 50%, #B8860B 100%)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '48px',
          fontWeight: 'bold',
          color: '#0f1115',
          boxShadow: '0 0 30px rgba(212, 175, 55, 0.4)',
          animation: 'pulse 2s infinite'
        }}>
          EG
        </div>
        <h1 style={{
          fontSize: '2.5rem',
          fontWeight: 700,
          color: '#D4AF37',
          fontFamily: "'Cinzel', serif",
          letterSpacing: '0.1em',
          margin: 0,
          textShadow: '0 0 20px rgba(212, 175, 55, 0.3)'
        }}>
          ELZAHY GROUP
        </h1>
      </div>

      {/* Loading Progress */}
      <div style={{
        width: '300px',
        marginBottom: '20px'
      }}>
        <div style={{
          width: '100%',
          height: '4px',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '2px',
          overflow: 'hidden'
        }}>
          <div style={{
            width: `${progress}%`,
            height: '100%',
            background: 'linear-gradient(90deg, #D4AF37 0%, #FFD700 50%, #D4AF37 100%)',
            borderRadius: '2px',
            transition: 'width 0.3s ease',
            boxShadow: '0 0 10px rgba(212, 175, 55, 0.5)'
          }} />
        </div>
        <div style={{
          textAlign: 'center',
          marginTop: '10px',
          fontSize: '0.9rem',
          color: '#cccccc'
        }}>
          {Math.round(progress)}%
        </div>
      </div>

      {/* Loading Text */}
      <div style={{
        fontSize: '1.1rem',
        color: '#D4AF37',
        fontWeight: 500,
        textAlign: 'center',
        minHeight: '24px'
      }}>
        {loadingText}
      </div>

      {/* Animated Dots */}
      <div style={{
        display: 'flex',
        gap: '8px',
        marginTop: '20px'
      }}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              width: '8px',
              height: '8px',
              background: '#D4AF37',
              borderRadius: '50%',
              animation: `bounce 1.4s infinite ease-in-out both`,
              animationDelay: `${i * 0.16}s`
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 0 30px rgba(212, 175, 55, 0.4);
          }
          50% {
            transform: scale(1.05);
            box-shadow: 0 0 40px rgba(212, 175, 55, 0.6);
          }
        }

        @keyframes bounce {
          0%, 80%, 100% {
            transform: scale(0);
          }
          40% {
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  )
}
