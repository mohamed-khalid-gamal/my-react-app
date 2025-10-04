/**
 * Admin Route Component
 * Guards routes that require admin authentication
 */

import React, { type ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/auth/AuthProvider';
import { UnauthorizedPage } from '../pages/UnauthorizedPage';

interface AdminRouteProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export const AdminRoute: React.FC<AdminRouteProps> = ({ 
  children, 
  fallback = <UnauthorizedPage />
}) => {
  const { isAuthenticated, isLoading, isAdmin } = useAuth();

  if (isLoading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f1115 0%, #1a1a1a 100%)'
      }}>
        <div style={{
          color: '#ffffff',
          fontSize: '18px',
          fontWeight: '500'
        }}>
          Loading...
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !isAdmin()) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
};

export default AdminRoute;
