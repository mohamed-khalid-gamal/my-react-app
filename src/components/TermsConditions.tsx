import React from 'react'

export function TermsConditions() {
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
            TERMS & CONDITIONS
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
            Please read these terms and conditions carefully before using our website and services.
          </p>
        </div>
      </section>

      {/* Terms and Conditions Content */}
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
              1. Acceptance of Terms
            </h2>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem'
            }}>
              By accessing and using the ELZAHY GROUP website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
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
              2. About ELZAHY GROUP
            </h2>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem'
            }}>
              ELZAHY GROUP is a leading construction and engineering company specializing in:
            </p>
            <ul style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem',
              paddingLeft: '2rem'
            }}>
              <li style={{ marginBottom: '0.5rem' }}>Commercial and residential construction projects</li>
              <li style={{ marginBottom: '0.5rem' }}>Infrastructure development and engineering services</li>
              <li style={{ marginBottom: '0.5rem' }}>Project management and consultation</li>
              <li style={{ marginBottom: '0.5rem' }}>Smart city and sustainable construction solutions</li>
              <li style={{ marginBottom: '0.5rem' }}>LEED and ISO certified construction practices</li>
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
              3. Use License
            </h2>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem'
            }}>
              Permission is granted to temporarily download one copy of the materials on ELZAHY GROUP's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
            </p>
            <ul style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem',
              paddingLeft: '2rem'
            }}>
              <li style={{ marginBottom: '0.5rem' }}>Modify or copy the materials</li>
              <li style={{ marginBottom: '0.5rem' }}>Use the materials for any commercial purpose or for any public display</li>
              <li style={{ marginBottom: '0.5rem' }}>Attempt to reverse engineer any software contained on the website</li>
              <li style={{ marginBottom: '0.5rem' }}>Remove any copyright or other proprietary notations from the materials</li>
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
              4. Services and Projects
            </h2>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem'
            }}>
              ELZAHY GROUP provides construction and engineering services subject to the following terms:
            </p>
            <ul style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem',
              paddingLeft: '2rem'
            }}>
              <li style={{ marginBottom: '0.5rem' }}>All projects are subject to separate contractual agreements</li>
              <li style={{ marginBottom: '0.5rem' }}>Project timelines and deliverables are outlined in individual contracts</li>
              <li style={{ marginBottom: '0.5rem' }}>Quality standards comply with Saudi Arabian construction regulations</li>
              <li style={{ marginBottom: '0.5rem' }}>Safety protocols are strictly enforced on all construction sites</li>
              <li style={{ marginBottom: '0.5rem' }}>Environmental sustainability practices are integrated into all projects</li>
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
              5. Intellectual Property Rights
            </h2>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem'
            }}>
              The content, organization, graphics, design, compilation, magnetic translation, digital conversion, and other matters related to the website are protected under applicable copyrights, trademarks, and other proprietary rights. The copying, redistribution, use, or publication by you of any such matters or any part of the website is strictly prohibited.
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
              6. User Responsibilities
            </h2>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem'
            }}>
              Users of our website and services agree to:
            </p>
            <ul style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem',
              paddingLeft: '2rem'
            }}>
              <li style={{ marginBottom: '0.5rem' }}>Provide accurate and truthful information</li>
              <li style={{ marginBottom: '0.5rem' }}>Use the website for lawful purposes only</li>
              <li style={{ marginBottom: '0.5rem' }}>Respect intellectual property rights</li>
              <li style={{ marginBottom: '0.5rem' }}>Not interfere with the website's operation</li>
              <li style={{ marginBottom: '0.5rem' }}>Maintain the confidentiality of any account information</li>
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
              7. Limitation of Liability
            </h2>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem'
            }}>
              In no event shall ELZAHY GROUP or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on ELZAHY GROUP's website, even if ELZAHY GROUP or an authorized representative has been notified orally or in writing of the possibility of such damage.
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
              8. Accuracy of Materials
            </h2>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem'
            }}>
              The materials appearing on ELZAHY GROUP's website could include technical, typographical, or photographic errors. ELZAHY GROUP does not warrant that any of the materials on its website are accurate, complete, or current. ELZAHY GROUP may make changes to the materials contained on its website at any time without notice.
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
              9. Governing Law
            </h2>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem'
            }}>
              These terms and conditions are governed by and construed in accordance with the laws of the Kingdom of Saudi Arabia. Any disputes relating to these terms and conditions will be subject to the exclusive jurisdiction of the courts of Saudi Arabia.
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
              10. Modifications
            </h2>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem'
            }}>
              ELZAHY GROUP may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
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
              11. Contact Information
            </h2>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              color: '#0f1115',
              marginBottom: '1.5rem'
            }}>
              If you have any questions about these Terms and Conditions, please contact us:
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
                Email: legal@elzahygroup.com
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
