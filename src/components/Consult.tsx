import React, { useState, useEffect, useRef } from 'react'
import { useParallax } from '../hooks/useParallax'
import { contactApi } from '../api/contactApi'
import { useNotifications } from './NotificationSystem'

export function Consult() {
  const { success, error } = useNotifications()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    role: '',
    phone: '',
    notes: '',
    date: '',
    time: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  // Mobile detection
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const heroRef = useParallax(0.1)
  const formRef = useParallax(0.15)
  const detailsRef = useParallax(0.2)

  useEffect(() => {
    // Scroll reveal observer - adjusted for mobile
    const observerOptions = {
      threshold: isMobile ? 0.1 : 0.5,
      rootMargin: isMobile ? '0px 0px -50px 0px' : '0px 0px -200px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed')
        }
      })
    }, observerOptions)

    // Observe all scroll reveal elements
    const scrollElements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-scale, .scroll-rotate')
    scrollElements.forEach((el) => observer.observe(el))

    return () => {
      observer.disconnect()
    }
  }, [isMobile])

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
    '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      // Prepare the data for the API
      const contactData = {
        fullName: formData.name,
        emailAddress: formData.email,
        subject: `Consultation Request - ${formData.company || 'No Company'}`,
        message: `Consultation Request Details:
        
Name: ${formData.name}
Company: ${formData.company || 'Not provided'}
Role: ${formData.role || 'Not provided'}
Phone: ${formData.phone || 'Not provided'}
Preferred Date: ${formData.date || 'Not specified'}
Preferred Time: ${formData.time || 'Not specified'}

Additional Notes:
${formData.notes || 'No additional notes provided'}`,
        phoneNumber: formData.phone || undefined,
        company: formData.company || undefined
      }

      // Send to backend
      await contactApi.createContactMessage(contactData)
      
      setIsSubmitting(false)
      setIsSubmitted(true)
      success('Your consultation request has been submitted successfully! We will contact you soon.')
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false)
        setFormData({
          name: '',
          email: '',
          company: '',
          role: '',
          phone: '',
          notes: '',
          date: '',
          time: ''
        })
      }, 3000)
    } catch (err) {
      setIsSubmitting(false)
      error('Failed to submit consultation request. Please try again or contact us directly.')
      console.error('Contact form submission error:', err)
    }
  }

  const getMinDate = () => {
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)
    return tomorrow.toISOString().split('T')[0]
  }

  const getMaxDate = () => {
    const today = new Date()
    const maxDate = new Date(today)
    maxDate.setDate(maxDate.getDate() + 30)
    return maxDate.toISOString().split('T')[0]
  }

  return (
    <div style={{ background: '#0f1115', color: '#ffffff', minHeight: '100vh' }}>
      <style>
        {`
          .scroll-reveal {
            opacity: 0;
            transform: translateY(40px);
            transition: all 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            transition-delay: 0.2s;
          }
          
          .scroll-reveal.revealed {
            opacity: 1;
            transform: translateY(0);
          }
          
          .scroll-reveal-left {
            opacity: 0;
            transform: translateX(-40px);
            transition: all 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            transition-delay: 0.2s;
          }
          
          .scroll-reveal-left.revealed {
            opacity: 1;
            transform: translateX(0);
          }
          
          .scroll-reveal-right {
            opacity: 0;
            transform: translateX(40px);
            transition: all 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            transition-delay: 0.2s;
          }
          
          .scroll-reveal-right.revealed {
            opacity: 1;
            transform: translateX(0);
          }
          
          .scroll-scale {
            opacity: 0;
            transform: scale(0.7);
            transition: all 2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            transition-delay: 0.3s;
          }
          
          .scroll-scale.revealed {
            opacity: 1;
            transform: scale(1);
          }
          
          .scroll-rotate {
            opacity: 0;
            transform: rotate(-8deg) translateY(50px);
            transition: all 2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            transition-delay: 0.3s;
          }
          
          .scroll-rotate.revealed {
            opacity: 1;
            transform: rotate(0deg) translateY(0);
          }

          /* Light grey placeholder for notes field only */
          .notes-field::placeholder {
            color: rgb(150, 150, 150) !important;
          }
        `}
      </style>
      {/* Hero Section */}
      <section 
        ref={heroRef as React.RefObject<HTMLElement>}
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          backgroundImage: 'url(/about.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          paddingTop: 'var(--nav-height)'
        }}
      >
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
            textShadow: '0 2px 8px rgba(0,0,0,0.6)',
            fontWeight: 500
          }}>
            PRIVATE CONSULTATION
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
            LET'S DISCUSS YOUR PROJECT
          </h1>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '1.3rem',
            opacity: 0.9,
            lineHeight: 1.6,
            maxWidth: '700px',
            margin: '0 auto'
          }}>
            Connect with our team of experts to explore innovative solutions tailored to your vision. Schedule a complimentary consultation to discuss your project goals, timeline, and requirements.
          </p>
        </div>
      </section>

      {/* Consultation Form Section */}
      <section 
        ref={formRef as React.RefObject<HTMLElement>}
        style={{
          padding: '8rem 2rem',
          background: '#ffffff',
          position: 'relative',
          color: '#0f1115'
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="scroll-reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{
              fontFamily: "'Cinzel', serif",
              fontSize: '3.5rem',
              fontWeight: 700,
              marginBottom: '2rem',
              color: '#000000'
            }}>
              Schedule Your Meeting
            </h2>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.2rem',
              color: '#555555',
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: 1.6
            }}>
              Complete the form below and our team will contact you within 24 hours to confirm your consultation details and answer any preliminary questions.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
            gap: isMobile ? '2rem' : '4rem',
            alignItems: 'start'
          }}>
            {/* Form */}
            <div 
              className="scroll-reveal-left" 
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 249, 250, 0.9) 100%)',
                backdropFilter: 'blur(15px)',
                borderRadius: '5px',
                padding: isMobile ? '2rem 1.5rem' : '3rem',
                border: '1px solid rgba(212, 175, 55, 0.2)',
                position: 'relative',
                zIndex: 2,
                boxShadow: '0 10px 40px rgba(212, 175, 55, 0.1)',
                // Ensure form is visible on mobile even without scroll animation
                opacity: isMobile ? 1 : undefined,
                transform: isMobile ? 'none' : undefined
              }}
            >
              {isSubmitted ? (
                <div style={{ textAlign: 'center', padding: '2rem' }}>
                  <div style={{
                    width: '80px',
                    height: '80px',
                    background: 'linear-gradient(135deg, #000000 0%, #1a1a1a 100%)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 2rem',
                    fontSize: '2rem',
                    color: '#ffffff',
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
                    border: '2px solid #000000'
                  }}>
                    ✓
                  </div>
                  <h3 style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: '2rem',
                    fontWeight: 700,
                    color: '#000000',
                    marginBottom: '1rem'
                  }}>
                    Request Received Successfully
                  </h3>
                  <p style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '1.1rem',
                    color: '#555555',
                    lineHeight: 1.6
                  }}>
                    Thank you for your interest. Our team will review your request and reach out within 24 hours to coordinate the consultation and address your needs.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                    gap: isMobile ? '1rem' : '2rem',
                    marginBottom: '2rem'
                  }}>
                    <div>
                      <label style={{
                        display: 'block',
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        color: '#0f1115',
                        marginBottom: '0.5rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em'
                      }}>
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        style={{
                          width: '100%',
                          padding: '1rem',
                          background: '#1a1a1a',
                          border: '2px solid rgba(212, 175, 55, 0.2)',
                          borderRadius: '5px',
                          color: '#D4AF37',
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '1rem',
                          transition: 'all 0.3s ease'
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = 'rgba(212, 175, 55, 0.5)'
                          e.target.style.boxShadow = '0 0 0 3px rgba(212, 175, 55, 0.1)'
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = 'rgba(212, 175, 55, 0.2)'
                          e.target.style.boxShadow = 'none'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{
                        display: 'block',
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        color: '#0f1115',
                        marginBottom: '0.5rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em'
                      }}>
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        style={{
                          width: '100%',
                          padding: '1rem',
                          background: '#1a1a1a',
                          border: '2px solid rgba(212, 175, 55, 0.2)',
                          borderRadius: '5px',
                          color: '#D4AF37',
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '1rem',
                          transition: 'all 0.3s ease'
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = 'rgba(212, 175, 55, 0.5)'
                          e.target.style.boxShadow = '0 0 0 3px rgba(212, 175, 55, 0.1)'
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = 'rgba(212, 175, 55, 0.2)'
                          e.target.style.boxShadow = 'none'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{
                        display: 'block',
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        color: '#0f1115',
                        marginBottom: '0.5rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em'
                      }}>
                        Company *
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        required
                        style={{
                          width: '100%',
                          padding: '1rem',
                          background: '#1a1a1a',
                          border: '2px solid rgba(255, 255, 255, 0.1)',
                          borderRadius: '5px',
                          color: '#ffffff',
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '1rem',
                          transition: 'all 0.3s ease'
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)'
                          e.target.style.boxShadow = '0 0 0 3px rgba(255, 255, 255, 0.05)'
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)'
                          e.target.style.boxShadow = 'none'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{
                        display: 'block',
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        color: '#0f1115',
                        marginBottom: '0.5rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em'
                      }}>
                        Role *
                      </label>
                      <input
                        type="text"
                        name="role"
                        value={formData.role}
                        onChange={handleInputChange}
                        required
                        style={{
                          width: '100%',
                          padding: '1rem',
                          background: '#1a1a1a',
                          border: '2px solid rgba(255, 255, 255, 0.1)',
                          borderRadius: '5px',
                          color: '#ffffff',
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '1rem',
                          transition: 'all 0.3s ease'
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)'
                          e.target.style.boxShadow = '0 0 0 3px rgba(255, 255, 255, 0.05)'
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)'
                          e.target.style.boxShadow = 'none'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{
                        display: 'block',
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        color: '#0f1115',
                        marginBottom: '0.5rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em'
                      }}>
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        style={{
                          width: '100%',
                          padding: '1rem',
                          background: '#1a1a1a',
                          border: '2px solid rgba(255, 255, 255, 0.1)',
                          borderRadius: '5px',
                          color: '#ffffff',
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '1rem',
                          transition: 'all 0.3s ease'
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)'
                          e.target.style.boxShadow = '0 0 0 3px rgba(255, 255, 255, 0.05)'
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)'
                          e.target.style.boxShadow = 'none'
                        }}
                      />
                    </div>
                  </div>

                  <div style={{ marginBottom: '2rem' }}>
                    <label style={{
                      display: 'block',
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      color: '#0f1115',
                      marginBottom: '0.5rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}>
                      Project Details
                    </label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      rows={4}
                      placeholder="Share your project vision, requirements, timeline, and any specific concerns..."
                      className="notes-field"
                      style={{
                        width: '100%',
                        padding: '1rem',
                        background: '#1a1a1a',
                        border: '2px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '5px',
                        color: '#ffffff',
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '1rem',
                        transition: 'all 0.3s ease',
                        resize: 'vertical'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)'
                        e.target.style.boxShadow = '0 0 0 3px rgba(255, 255, 255, 0.05)'
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)'
                        e.target.style.boxShadow = 'none'
                      }}
                    />
                  </div>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                    gap: isMobile ? '1rem' : '2rem',
                    marginBottom: '3rem'
                  }}>
                    <div>
                      <label style={{
                        display: 'block',
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        color: '#0f1115',
                        marginBottom: '0.5rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em'
                      }}>
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        min={getMinDate()}
                        max={getMaxDate()}
                        required
                        style={{
                          width: '100%',
                          padding: '1rem',
                          background: '#ffffff',
                          border: '2px solid rgba(0, 0, 0, 0.1)',
                          borderRadius: '5px',
                          color: '#000000',
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '1rem',
                          transition: 'all 0.3s ease'
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = 'rgba(0, 0, 0, 0.3)'
                          e.target.style.boxShadow = '0 0 0 3px rgba(0, 0, 0, 0.05)'
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = 'rgba(0, 0, 0, 0.1)'
                          e.target.style.boxShadow = 'none'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{
                        display: 'block',
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        color: '#0f1115',
                        marginBottom: '0.5rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em'
                      }}>
                        Preferred Time *
                      </label>
                      <select
                        name="time"
                        value={formData.time}
                        onChange={handleInputChange}
                        required
                        style={{
                          width: '100%',
                          padding: '1rem',
                          background: '#ffffff',
                          border: '2px solid rgba(0, 0, 0, 0.1)',
                          borderRadius: '5px',
                          color: '#000000',
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '1rem',
                          transition: 'all 0.3s ease'
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = 'rgba(0, 0, 0, 0.3)'
                          e.target.style.boxShadow = '0 0 0 3px rgba(0, 0, 0, 0.05)'
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = 'rgba(0, 0, 0, 0.1)'
                          e.target.style.boxShadow = 'none'
                        }}
                      >
                        <option value="">Select Time</option>
                        {timeSlots.map((time) => (
                          <option key={time} value={time}>
                            {time}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    style={{
                      width: '100%',
                      background: isSubmitting 
                        ? 'rgba(0,0,0,0.5)' 
                        : 'linear-gradient(135deg, #000000 0%, #1a1a1a 100%)',
                      color: '#ffffff',
                      border: '2px solid #000000',
                      padding: '1.5rem 3rem',
                      borderRadius: '5px',
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      cursor: isSubmitting ? 'not-allowed' : 'pointer',
                      transition: 'all 0.3s ease',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      boxShadow: isSubmitting 
                        ? 'none' 
                        : '0 8px 32px rgba(0, 0, 0, 0.2)'
                    }}
                    onMouseEnter={(e) => {
                      if (!isSubmitting) {
                        e.currentTarget.style.transform = 'translateY(-2px)'
                        e.currentTarget.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.3)'
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isSubmitting) {
                        e.currentTarget.style.transform = 'translateY(0)'
                        e.currentTarget.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.2)'
                      }
                    }}
                  >
                    {isSubmitting ? 'Submitting Request...' : 'Request Consultation'}
                  </button>
                </form>
              )}
            </div>

            {/* Consultation Details */}
            <div 
              className="scroll-reveal-right"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 249, 250, 0.9) 100%)',
                backdropFilter: 'blur(15px)',
                borderRadius: '5px',
                padding: '3rem',
                border: '1px solid rgba(212, 175, 55, 0.2)',
                position: 'relative',
                zIndex: 2,
                boxShadow: '0 10px 40px rgba(212, 175, 55, 0.1)'
              }}
            >
              <h3 style={{
                fontFamily: "'Cinzel', serif",
                fontSize: '2rem',
                fontWeight: 700,
                color: '#0f1115',
                marginBottom: '2rem',
                textAlign: 'center'
              }}>
                What to Expect
              </h3>

              <div style={{ marginBottom: '2rem' }}>
                <h4 style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '1.2rem',
                  fontWeight: 600,
                  color: '#000000',
                  marginBottom: '1rem'
                }}>
                  1. Initial Assessment
                </h4>
                <p style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '1rem',
                  color: '#555555',
                  lineHeight: 1.6,
                  paddingLeft: '1.5rem'
                }}>
                  Our team will review your project requirements, objectives, and timeline to gain a comprehensive understanding of your vision and constraints.
                </p>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <h4 style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '1.2rem',
                  fontWeight: 600,
                  color: '#000000',
                  marginBottom: '1rem'
                }}>
                  2. Expert Consultation
                </h4>
                <p style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '1rem',
                  color: '#555555',
                  lineHeight: 1.6,
                  paddingLeft: '1.5rem'
                }}>
                  Connect with our specialists who will share industry insights, discuss feasibility, and outline strategic recommendations tailored to your project.
                </p>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <h4 style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '1.2rem',
                  fontWeight: 600,
                  color: '#000000',
                  marginBottom: '1rem'
                }}>
                  3. Detailed Proposal
                </h4>
                <p style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '1rem',
                  color: '#555555',
                  lineHeight: 1.6,
                  paddingLeft: '1.5rem'
                }}>
                  Receive a comprehensive proposal including scope, timeline, resource allocation, and cost structure customized to your specific requirements.
                </p>
              </div>

              <div style={{
                background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.03) 0%, rgba(0, 0, 0, 0.02) 100%)',
                border: '2px solid rgba(0, 0, 0, 0.08)',
                borderRadius: '5px',
                padding: '1.5rem',
                marginTop: '2rem'
              }}>
                <h4 style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  color: '#000000',
                  marginBottom: '0.5rem',
                  textAlign: 'center',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>
                  Session Details
                </h4>
                <p style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '1rem',
                  color: '#555555',
                  textAlign: 'center',
                  margin: 0
                }}>
                  Duration: 60-90 minutes | Complimentary
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section style={{
        padding: '6rem 2rem',
        background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.03) 0%, transparent 100%)',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{
            fontFamily: "'Cinzel', serif",
            fontSize: '3rem',
            fontWeight: 700,
            marginBottom: '2rem',
            color: '#ffffff'
          }}>
            Alternative Contact Methods
          </h2>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '1.2rem',
            color: 'rgba(255,255,255,0.8)',
            marginBottom: '3rem',
            lineHeight: 1.6
          }}>
            Prefer to reach out directly? Contact our team through any of the following channels.
          </p>
          <div style={{
            display: 'flex',
            gap: '2rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <a
              href="https://maps.app.goo.gl/TRmPgHR1DZDKULCAA"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.08) 0%, rgba(0, 0, 0, 0.05) 100%)',
                backdropFilter: 'blur(10px)',
                borderRadius: '5px',
                padding: '2rem',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                minWidth: '250px',
                boxShadow: '0 8px 25px rgba(0, 0, 0, 0.2)',
                textDecoration: 'none',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = '0 12px 35px rgba(0, 0, 0, 0.3)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.2)'
              }}
            >
              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '1.3rem',
                fontWeight: 600,
                color: '#ffffff',
                marginBottom: '0.5rem'
              }}>
                Sheraton, Egypt
              </div>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.9rem',
                color: 'rgba(255,255,255,0.6)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                Visit Us
              </div>
            </a>
            <a
              href="mailto:info@elzahygroup.com"
              style={{
                background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.08) 0%, rgba(0, 0, 0, 0.05) 100%)',
                backdropFilter: 'blur(10px)',
                borderRadius: '5px',
                padding: '2rem',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                minWidth: '250px',
                boxShadow: '0 8px 25px rgba(0, 0, 0, 0.2)',
                textDecoration: 'none',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = '0 12px 35px rgba(0, 0, 0, 0.3)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.2)'
              }}
            >
              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '1.3rem',
                fontWeight: 600,
                color: '#ffffff',
                marginBottom: '0.5rem',
                wordBreak: 'break-all'
              }}>
                info@elzahygroup.com
              </div>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.9rem',
                color: 'rgba(255,255,255,0.6)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                Email Us
              </div>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
