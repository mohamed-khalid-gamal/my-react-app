/**
 * Admin Breadcrumb Navigation Component
 * Provides breadcrumb navigation with micro-interactions and back/forward buttons
 */

import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

interface BreadcrumbItem {
  label: string;
  path: string;
  icon?: string;
}

export const AdminBreadcrumb: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(false);

  // Mobile detection
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Generate breadcrumb items based on current path
  const generateBreadcrumbs = (): BreadcrumbItem[] => {
    const pathSegments = location.pathname.split('/').filter(Boolean);
    const breadcrumbs: BreadcrumbItem[] = [];

    // Always start with Admin Dashboard
    breadcrumbs.push({
      label: 'Dashboard',
      path: '/admin/dashboard',
      icon: '🏠'
    });

    // Handle different admin routes
    if (pathSegments.length > 1) {
      const section = pathSegments[1];
      
      switch (section) {
        case 'projects':
          breadcrumbs.push({
            label: 'Projects',
            path: '/admin/projects',
            icon: '📁'
          });
          
          if (pathSegments[2] === 'new') {
            breadcrumbs.push({
              label: 'New Project',
              path: '/admin/projects/new',
              icon: '➕'
            });
          } else if (pathSegments[2] && pathSegments[3] === 'edit') {
            breadcrumbs.push({
              label: 'Edit Project',
              path: location.pathname,
              icon: '✏️'
            });
          } else if (pathSegments[2]) {
            breadcrumbs.push({
              label: 'Project Details',
              path: location.pathname,
              icon: '👁️'
            });
          }
          break;
          
        case 'awards':
          breadcrumbs.push({
            label: 'Awards',
            path: '/admin/awards',
            icon: '🏆'
          });
          break;
          
        case 'users':
          breadcrumbs.push({
            label: 'Users',
            path: '/admin/users',
            icon: '👥'
          });
          break;
          
        case 'contact':
          breadcrumbs.push({
            label: 'Contact Messages',
            path: '/admin/contact',
            icon: '📧'
          });
          break;
          
        case 'requests':
          breadcrumbs.push({
            label: 'Admin Requests',
            path: '/admin/requests',
            icon: '📋'
          });
          break;
      }
    }

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  const handleBack = () => {
    navigate(-1);
  };

  const handleForward = () => {
    navigate(1);
  };

  return (
    <div style={{
      background: 'rgba(0, 0, 0, 0.8)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      padding: isMobile ? '0.75rem 1rem' : '1rem 2rem',
      position: 'sticky',
      top: '80px', // Account for main navbar height
      zIndex: 100,
      marginBottom: '2rem',
      overflow: 'hidden'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        gap: isMobile ? '0.5rem' : '1rem',
        flexWrap: isMobile ? 'wrap' : 'nowrap',
        minHeight: isMobile ? 'auto' : '40px'
      }}>
        {/* Back/Forward Navigation */}
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          marginRight: isMobile ? '0.5rem' : '1rem',
          flexShrink: 0
        }}>
          <button
            onClick={handleBack}
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '8px',
              padding: '0.5rem',
              color: '#ffffff',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: isMobile ? '32px' : '36px',
              height: isMobile ? '32px' : '36px',
              fontSize: isMobile ? '0.9rem' : '1rem'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
              e.currentTarget.style.transform = 'translateX(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
              e.currentTarget.style.transform = 'translateX(0)';
            }}
            title="Go Back"
          >
            ←
          </button>
          
          <button
            onClick={handleForward}
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '8px',
              padding: '0.5rem',
              color: '#ffffff',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: isMobile ? '32px' : '36px',
              height: isMobile ? '32px' : '36px',
              fontSize: isMobile ? '0.9rem' : '1rem'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
              e.currentTarget.style.transform = 'translateX(2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
              e.currentTarget.style.transform = 'translateX(0)';
            }}
            title="Go Forward"
          >
            →
          </button>
        </div>

        {/* Breadcrumb Navigation */}
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          gap: isMobile ? '0.25rem' : '0.5rem',
          flex: 1,
          minWidth: 0,
          overflow: isMobile ? 'hidden' : 'visible'
        }}>
          {breadcrumbs.map((item, index) => (
            <React.Fragment key={item.path}>
              {index > 0 && (
                <span style={{
                  color: 'rgba(255, 255, 255, 0.5)',
                  fontSize: '0.9rem',
                  margin: '0 0.25rem'
                }}>
                  /
                </span>
              )}
              
              <Link
                to={item.path}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: isMobile ? '0.25rem' : '0.5rem',
                  padding: isMobile ? '0.25rem 0.5rem' : '0.5rem 0.75rem',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  color: index === breadcrumbs.length - 1 ? '#ffffff' : 'rgba(255, 255, 255, 0.7)',
                  background: index === breadcrumbs.length - 1 
                    ? 'rgba(255, 255, 255, 0.15)' 
                    : 'transparent',
                  border: index === breadcrumbs.length - 1 
                    ? '1px solid rgba(255, 255, 255, 0.3)' 
                    : '1px solid transparent',
                  transition: 'all 0.3s ease',
                  fontSize: isMobile ? '0.8rem' : '0.9rem',
                  fontWeight: index === breadcrumbs.length - 1 ? '600' : '400',
                  whiteSpace: 'nowrap',
                  flexShrink: isMobile && index < breadcrumbs.length - 1 ? 1 : 0
                }}
                onMouseEnter={(e) => {
                  if (index !== breadcrumbs.length - 1) {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.color = '#ffffff';
                    e.currentTarget.style.transform = 'translateY(-1px)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (index !== breadcrumbs.length - 1) {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }
                }}
              >
                {item.icon && (
                  <span style={{ fontSize: '1rem' }}>
                    {item.icon}
                  </span>
                )}
                <span>{item.label}</span>
              </Link>
            </React.Fragment>
          ))}
        </nav>

        {/* Current Path Indicator */}
        {!isMobile && (
          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '6px',
            padding: '0.25rem 0.5rem',
            fontSize: '0.8rem',
            color: 'rgba(255, 255, 255, 0.8)',
            fontFamily: 'monospace',
            flexShrink: 0
          }}>
            {location.pathname}
          </div>
        )}
      </div>
    </div>
  );
};
