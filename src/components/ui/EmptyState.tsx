/**
 * Empty State Component
 * Shows helpful message when no data is available
 */

import React from 'react';

interface EmptyStateProps {
  icon?: string;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = '📭',
  title,
  description,
  action,
}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 2rem',
        textAlign: 'center',
        background: 'var(--black-800)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid rgba(212, 175, 55, 0.1)',
      }}
    >
      <div
        style={{
          fontSize: '4rem',
          marginBottom: '1rem',
          opacity: 0.5,
        }}
      >
        {icon}
      </div>
      <h3
        style={{
          fontSize: '1.5rem',
          fontWeight: 600,
          color: 'var(--white-100)',
          marginBottom: '0.5rem',
          fontFamily: "'Inter', sans-serif",
        }}
      >
        {title}
      </h3>
      {description && (
        <p
          style={{
            fontSize: '1rem',
            color: 'var(--white-70)',
            marginBottom: action ? '1.5rem' : 0,
            maxWidth: '400px',
          }}
        >
          {description}
        </p>
      )}
      {action && (
        <button
          onClick={action.onClick}
          style={{
            background: 'var(--gradient-primary)',
            color: '#000000',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            padding: '12px 24px',
            fontSize: '14px',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all var(--transition-base)',
            boxShadow: 'var(--shadow-gold)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = 'var(--shadow-gold-glow)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'var(--shadow-gold)';
          }}
        >
          {action.label}
        </button>
      )}
    </div>
  );
};

