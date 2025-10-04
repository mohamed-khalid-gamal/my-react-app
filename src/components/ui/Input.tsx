/**
 * Enhanced Input Component
 * Consistent, accessible input with proper contrast
 */

import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
  variant?: 'default' | 'admin';
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  fullWidth = false,
  variant = 'default',
  className,
  style,
  ...props
}) => {
  const [isFocused, setIsFocused] = React.useState(false);

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    width: fullWidth ? '100%' : 'auto',
  };

  const labelStyle: React.CSSProperties = {
    fontFamily: "'Inter', sans-serif",
    fontSize: '14px',
    fontWeight: 600,
    color: 'var(--white-90)',
    letterSpacing: '0.02em',
  };

  const inputBaseStyle: React.CSSProperties = {
    width: '100%',
    padding: '12px 16px',
    fontFamily: "'Inter', sans-serif",
    fontSize: '16px',
    borderRadius: 'var(--radius-md)',
    transition: 'all var(--transition-base)',
    outline: 'none',
    ...style,
  };

  const variantStyles = {
    default: {
      background: 'var(--black-800)',
      border: `2px solid ${error ? '#ef4444' : isFocused ? '#D4AF37' : 'var(--black-600)'}`,
      color: 'var(--white-100)',
      boxShadow: isFocused ? '0 0 0 3px rgba(212, 175, 55, 0.1)' : 'none',
    },
    admin: {
      background: 'var(--black-700)',
      border: `2px solid ${error ? '#ef4444' : isFocused ? '#D4AF37' : 'rgba(212, 175, 55, 0.2)'}`,
      color: 'var(--white-100)',
      boxShadow: isFocused ? 'var(--shadow-gold)' : 'var(--shadow-sm)',
    },
  };

  const inputStyle: React.CSSProperties = {
    ...inputBaseStyle,
    ...variantStyles[variant],
  };

  const errorStyle: React.CSSProperties = {
    fontSize: '13px',
    color: '#ef4444',
    fontWeight: 500,
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  };

  const helperTextStyle: React.CSSProperties = {
    fontSize: '13px',
    color: 'var(--white-50)',
  };

  return (
    <div style={containerStyle} className={className}>
      {label && <label style={labelStyle}>{label}</label>}
      <input
        style={inputStyle}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...props}
      />
      {error && (
        <div style={errorStyle}>
          <span>⚠</span>
          {error}
        </div>
      )}
      {helperText && !error && (
        <div style={helperTextStyle}>{helperText}</div>
      )}
    </div>
  );
};

