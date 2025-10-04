/**
 * Unauthorized Access Page
 * Displayed when users try to access admin pages without proper authentication
 */

import React from 'react';
import { Link } from 'react-router-dom';

export const UnauthorizedPage: React.FC = () => {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f1115 0%, #1a1a1a 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      color: '#ffffff'
    }}>
      <div style={{
        maxWidth: '600px',
        textAlign: 'center',
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(20px)',
        borderRadius: '20px',
        padding: '3rem 2rem',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)'
      }}>
        {/* Icon */}
        <div style={{
          fontSize: '4rem',
          marginBottom: '1.5rem',
          opacity: 0.8
        }}>
          🔒
        </div>

        {/* Title */}
        <h1 style={{
          fontFamily: "'Cinzel', serif",
          fontSize: '2.5rem',
          fontWeight: 700,
          marginBottom: '1rem',
          background: 'linear-gradient(135deg, #ffffff 0%, #cccccc 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          Access Denied
        </h1>

        {/* Subtitle */}
        <h2 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '1.5rem',
          fontWeight: 400,
          color: '#cccccc',
          marginBottom: '2rem',
          lineHeight: 1.4
        }}>
          Unauthorized Access
        </h2>

        {/* Description */}
        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '1.1rem',
          lineHeight: 1.6,
          color: '#aaaaaa',
          marginBottom: '2.5rem',
          maxWidth: '500px',
          margin: '0 auto 2.5rem auto'
        }}>
          You don't have permission to access this admin area. 
          Please contact the administrator to request authorization.
        </p>

        {/* Contact Information */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '12px',
          padding: '1.5rem',
          marginBottom: '2.5rem',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <h3 style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '1.2rem',
            fontWeight: 600,
            color: '#ffffff',
            marginBottom: '1rem'
          }}>
            Need Access?
          </h3>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '1rem',
            color: '#cccccc',
            marginBottom: '1rem'
          }}>
            Contact the administrator to request admin privileges:
          </p>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            alignItems: 'center'
          }}>
            <a 
              href="mailto:admin@elzahygroup.com"
              style={{
                color: '#ffffff',
                textDecoration: 'none',
                fontFamily: "'Inter', sans-serif",
                fontSize: '1rem',
                padding: '0.5rem 1rem',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '6px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              📧 admin@elzahygroup.com
            </a>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <Link
            to="/"
            style={{
              background: 'linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%)',
              color: '#000000',
              textDecoration: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontFamily: "'Inter', sans-serif",
              fontSize: '1rem',
              fontWeight: 600,
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 12px rgba(255, 255, 255, 0.1)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(255, 255, 255, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(255, 255, 255, 0.1)';
            }}
          >
            🏠 Go to Homepage
          </Link>
          
          <Link
            to="/admin"
            style={{
              background: 'transparent',
              color: '#ffffff',
              textDecoration: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontFamily: "'Inter', sans-serif",
              fontSize: '1rem',
              fontWeight: 600,
              border: '2px solid rgba(255, 255, 255, 0.3)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.6)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            🔑 Admin Login
          </Link>
        </div>

        {/* Footer Note */}
        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '0.9rem',
          color: '#888888',
          marginTop: '2rem',
          fontStyle: 'italic'
        }}>
          If you believe this is an error, please contact support.
        </p>
      </div>
    </div>
  );
};

export default UnauthorizedPage;
