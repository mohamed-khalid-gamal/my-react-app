import React from 'react'

export function PrivacyPolicy() {
  return (
    <div style={{ background: '#0f1115', color: '#ffffff', minHeight: '100vh' }}>
      {/* Hero Section */}
      <section style={{
        minHeight: '50vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        backgroundImage: 'url(/about.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        paddingTop: 'var(--nav-height)'
      }}>
        {/* Subtle radial glow for elegance */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 50%, rgba(255,230,100,0.15) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />
        
        <div style={{ textAlign: 'center', maxWidth: '900px', padding: '0 2rem', position: 'relative', zIndex: 1 }}>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '1rem',
            letterSpacing: '0.2em',
            marginBottom: '1rem',
            color: '#D4AF37',
            textShadow: '0 2px 8px rgba(0,0,0,0.6)'
          }}>
            LEGAL INFORMATION
          </p>
          <h1 style={{
            fontFamily: "'Cinzel', serif",
            fontSize: '4.5rem',
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: '2rem',
            color: '#ffffff',
            textShadow: '0 4px 20px rgba(0,0,0,0.8), 0 2px 10px rgba(0,0,0,0.6)'
          }}>
            PRIVACY POLICY
          </h1>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '1.3rem',
            lineHeight: 1.6,
            color: '#ffffff',
            textShadow: '0 2px 10px rgba(0,0,0,0.7)',
            maxWidth: '700px',
            margin: '0 auto'
          }}>
            Your privacy is important to us. Learn how we collect, use, and protect your personal information.
          </p>
        </div>
      </section>

      {/* Privacy Policy Content */}
      <section style={{
        padding: '4rem 2rem',
        background: '#ffffff',
        position: 'relative',
        zIndex: 1,
        color: '#0f1115'
      }}>
        <div style={{
          maxWidth: '900px',
          margin: '0 auto',
          lineHeight: 1.8
        }}>
          <div style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '1.1rem',
            color: '#555555',
            marginBottom: '3rem',
            textAlign: 'center'
          }}>
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </div>

          <div style={{ marginBottom: '3rem' }}>
            <h2 style={{
              fontFamily: "'Cinzel', serif",
              fontSize: '2rem',
              fontWeight: 700,
              marginBottom: '1.5rem',
              background: 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              1. Introduction
            </h2>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem'
            }}>
              ELZAHY GROUP ("we," "our," or "us") is committed to protecting your privacy and personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or engage with our construction and engineering services.
            </p>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem'
            }}>
              By using our website and services, you consent to the data practices described in this Privacy Policy.
            </p>
          </div>

          <div style={{ marginBottom: '3rem' }}>
            <h2 style={{
              fontFamily: "'Cinzel', serif",
              fontSize: '2rem',
              fontWeight: 700,
              marginBottom: '1.5rem',
              background: 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              2. Information We Collect
            </h2>
            <h3 style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '1.3rem',
              fontWeight: 600,
              color: '#0f1115',
              marginBottom: '1rem',
              marginTop: '2rem'
            }}>
              Personal Information
            </h3>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem'
            }}>
              We may collect personal information that you voluntarily provide to us, including:
            </p>
            <ul style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem',
              paddingLeft: '2rem'
            }}>
              <li style={{ marginBottom: '0.5rem' }}>Name and contact information (email, phone number, address)</li>
              <li style={{ marginBottom: '0.5rem' }}>Company information and job title</li>
              <li style={{ marginBottom: '0.5rem' }}>Project requirements and specifications</li>
              <li style={{ marginBottom: '0.5rem' }}>Consultation and inquiry details</li>
              <li style={{ marginBottom: '0.5rem' }}>Payment and billing information</li>
            </ul>

            <h3 style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '1.3rem',
              fontWeight: 600,
              color: '#0f1115',
              marginBottom: '1rem',
              marginTop: '2rem'
            }}>
              Automatically Collected Information
            </h3>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem'
            }}>
              We may automatically collect certain information about your device and usage patterns:
            </p>
            <ul style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem',
              paddingLeft: '2rem'
            }}>
              <li style={{ marginBottom: '0.5rem' }}>IP address and location data</li>
              <li style={{ marginBottom: '0.5rem' }}>Browser type and version</li>
              <li style={{ marginBottom: '0.5rem' }}>Operating system</li>
              <li style={{ marginBottom: '0.5rem' }}>Pages visited and time spent on our website</li>
              <li style={{ marginBottom: '0.5rem' }}>Referring website information</li>
            </ul>
          </div>

          <div style={{ marginBottom: '3rem' }}>
            <h2 style={{
              fontFamily: "'Cinzel', serif",
              fontSize: '2rem',
              fontWeight: 700,
              marginBottom: '1.5rem',
              background: 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              3. How We Use Your Information
            </h2>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem'
            }}>
              We use the collected information for the following purposes:
            </p>
            <ul style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem',
              paddingLeft: '2rem'
            }}>
              <li style={{ marginBottom: '0.5rem' }}>To provide and improve our construction and engineering services</li>
              <li style={{ marginBottom: '0.5rem' }}>To process project inquiries and consultations</li>
              <li style={{ marginBottom: '0.5rem' }}>To communicate with you about projects and services</li>
              <li style={{ marginBottom: '0.5rem' }}>To send newsletters and updates about our work</li>
              <li style={{ marginBottom: '0.5rem' }}>To analyze website usage and improve user experience</li>
              <li style={{ marginBottom: '0.5rem' }}>To comply with legal obligations and regulatory requirements</li>
            </ul>
          </div>

          <div style={{ marginBottom: '3rem' }}>
            <h2 style={{
              fontFamily: "'Cinzel', serif",
              fontSize: '2rem',
              fontWeight: 700,
              marginBottom: '1.5rem',
              background: 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              4. Information Sharing and Disclosure
            </h2>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem'
            }}>
              We do not sell, trade, or rent your personal information to third parties. We may share your information in the following circumstances:
            </p>
            <ul style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem',
              paddingLeft: '2rem'
            }}>
              <li style={{ marginBottom: '0.5rem' }}>With trusted service providers who assist in our operations</li>
              <li style={{ marginBottom: '0.5rem' }}>When required by law or to protect our legal rights</li>
              <li style={{ marginBottom: '0.5rem' }}>In connection with business transfers or acquisitions</li>
              <li style={{ marginBottom: '0.5rem' }}>With your explicit consent</li>
            </ul>
          </div>

          <div style={{ marginBottom: '3rem' }}>
            <h2 style={{
              fontFamily: "'Cinzel', serif",
              fontSize: '2rem',
              fontWeight: 700,
              marginBottom: '1.5rem',
              background: 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              5. Data Security
            </h2>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem'
            }}>
              We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.
            </p>
          </div>

          <div style={{ marginBottom: '3rem' }}>
            <h2 style={{
              fontFamily: "'Cinzel', serif",
              fontSize: '2rem',
              fontWeight: 700,
              marginBottom: '1.5rem',
              background: 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              6. Your Rights
            </h2>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem'
            }}>
              You have the right to:
            </p>
            <ul style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem',
              paddingLeft: '2rem'
            }}>
              <li style={{ marginBottom: '0.5rem' }}>Access your personal information</li>
              <li style={{ marginBottom: '0.5rem' }}>Correct inaccurate information</li>
              <li style={{ marginBottom: '0.5rem' }}>Request deletion of your information</li>
              <li style={{ marginBottom: '0.5rem' }}>Withdraw consent for data processing</li>
              <li style={{ marginBottom: '0.5rem' }}>Object to certain uses of your information</li>
            </ul>
          </div>

          <div style={{ marginBottom: '3rem' }}>
            <h2 style={{
              fontFamily: "'Cinzel', serif",
              fontSize: '2rem',
              fontWeight: 700,
              marginBottom: '1.5rem',
              background: 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              7. Cookies and Tracking Technologies
            </h2>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem'
            }}>
              Our website uses cookies and similar tracking technologies to enhance your browsing experience and analyze website traffic. You can control cookie settings through your browser preferences.
            </p>
          </div>

          <div style={{ marginBottom: '3rem' }}>
            <h2 style={{
              fontFamily: "'Cinzel', serif",
              fontSize: '2rem',
              fontWeight: 700,
              marginBottom: '1.5rem',
              background: 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              8. Changes to This Privacy Policy
            </h2>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem'
            }}>
              We may update this Privacy Policy from time to time. We will notify you of any significant changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
            </p>
          </div>

          <div style={{ marginBottom: '3rem' }}>
            <h2 style={{
              fontFamily: "'Cinzel', serif",
              fontSize: '2rem',
              fontWeight: 700,
              marginBottom: '1.5rem',
              background: 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              9. Contact Us
            </h2>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem'
            }}>
              If you have any questions about this Privacy Policy or our data practices, please contact us:
            </p>
            <div style={{
              background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, rgba(255, 215, 0, 0.05) 100%)',
              borderRadius: '8px',
              padding: '2rem',
              border: '1px solid rgba(212, 175, 55, 0.2)',
              marginBottom: '2rem'
            }}>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '1rem',
                color: '#0f1115',
                marginBottom: '0.5rem'
              }}>
                <strong>ELZAHY GROUP</strong>
              </p>
              <p style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '1rem',
                color: '#0f1115',
                marginBottom: '0.5rem'
              }}>
                Email: info@elzahygroup.com
              </p>
              <p style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '1rem',
                color: '#0f1115',
                marginBottom: '0.5rem'
              }}>
                Phone: +966 XX XXX XXXX
              </p>
              <p style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '1rem',
                color: '#0f1115'
              }}>
                Address: [Company Address], Saudi Arabia
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
