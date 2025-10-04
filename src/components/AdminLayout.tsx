/**
 * Admin Layout Component
 * Provides consistent layout for all admin pages with proper spacing and navigation
 */

import React from 'react';
import { AdminBreadcrumb } from './AdminBreadcrumb';

interface AdminLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  showBreadcrumb?: boolean;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  children,
  title,
  subtitle,
  showBreadcrumb = true
}) => {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--gradient-black)',
      paddingTop: 'var(--nav-height)'
    }}>
      {/* Breadcrumb Navigation */}
      {showBreadcrumb && <AdminBreadcrumb />}
      
      {/* Main Content */}
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '0 clamp(0.75rem, 4vw, 2rem) clamp(0.75rem, 4vw, 2rem)',
        width: '100%',
        boxSizing: 'border-box'
      }}>
        {/* Page Header */}
        {(title || subtitle) && (
          <div style={{
            marginBottom: '2.5rem',
            paddingBottom: '1.5rem',
            borderBottom: '1px solid rgba(212, 175, 55, 0.1)'
          }}>
            {title && (
              <h1 style={{
                fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                fontWeight: 700,
                background: 'var(--gradient-primary)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                margin: '0 0 0.5rem 0',
                letterSpacing: '-0.02em',
                fontFamily: "'Inter', sans-serif"
              }}>
                {title}
              </h1>
            )}
            {subtitle && (
              <p style={{
                color: 'var(--white-70)',
                fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
                margin: 0,
                fontWeight: 400,
                lineHeight: 1.6
              }}>
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* Page Content */}
        {children}
      </div>
    </div>
  );
};
