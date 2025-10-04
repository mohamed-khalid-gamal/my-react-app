/**
 * Loading Spinner Component
 * Consistent loading indicator with sizes
 */

import React from 'react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: 'gold' | 'white' | 'black';
  fullScreen?: boolean;
  text?: string;
}

const sizeMap = {
  sm: '20px',
  md: '40px',
  lg: '60px',
  xl: '80px',
};

const colorMap = {
  gold: '#D4AF37',
  white: '#ffffff',
  black: '#000000',
};

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  color = 'gold',
  fullScreen = false,
  text,
}) => {
  const spinnerSize = sizeMap[size];
  const spinnerColor = colorMap[color];

  const containerStyle: React.CSSProperties = fullScreen
    ? {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--black-900)',
        zIndex: 9999,
        gap: '20px',
      }
    : {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '20px',
      };

  const spinnerStyle: React.CSSProperties = {
    width: spinnerSize,
    height: spinnerSize,
    border: `3px solid rgba(255, 255, 255, 0.1)`,
    borderTopColor: spinnerColor,
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  };

  const textStyle: React.CSSProperties = {
    color: 'var(--white-90)',
    fontSize: '16px',
    fontWeight: 500,
    fontFamily: "'Inter', sans-serif",
  };

  return (
    <div style={containerStyle}>
      <div style={spinnerStyle} />
      {text && <div style={textStyle}>{text}</div>}
    </div>
  );
};

