'use client'

import { useState } from 'react'
import Navigationforgallery from '@/app/components/Navigationforgallery'
import Footer from '@/app/components/Footer'
import ScrollToTopButton from '@/app/components/ScrollToTopButton'


export default function ContactPage() {
  const [location, setLocation] = useState<'gurgaon' | 'noida'>('gurgaon')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    // Simulate API call
    setTimeout(() => {
      console.log('Form submitted:', formData)
      setSubmitStatus('success')
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
      setIsSubmitting(false)
    }, 1500)
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #f8f8f8 0%, #e8e8e8 100%)',
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    }}>
      <Navigationforgallery location={location} setLocation={setLocation} />
      
      {/* Hero Section */}
      <section style={{
        paddingTop: '120px',
        paddingBottom: '4rem',
        background: 'linear-gradient(135deg, #8B4513 0%, #D4AF37 100%)',
        color: 'white',
        textAlign: 'center'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1rem'
        }}>
          <h1 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            marginBottom: '1rem',
            letterSpacing: '0.05em',
            fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            fontWeight: '400'
          }}>
            Get In Touch
          </h1>
          <div style={{
            width: '8rem',
            height: '2px',
            background: 'white',
            margin: '0 auto 1.5rem'
          }}></div>
          <p style={{
            fontSize: '1.25rem',
            color: 'rgba(255,255,255,0.9)',
            maxWidth: '600px',
            margin: '0 auto',
            fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            fontWeight: '400'
          }}>
            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section style={{
        padding: '5rem 0',
        background: '#f8f8f8'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '0 1rem'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
            gap: '4rem',
            alignItems: 'start'
          }}>
            {/* Contact Information */}
            <div style={{
              background: 'white',
              borderRadius: '20px',
              padding: '3rem',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
              border: '1px solid #f0f0f0'
            }}>
              <h2 style={{
                fontSize: '2rem',
                color: '#8B4513',
                marginBottom: '1.5rem',
              }}>
                Contact Information
              </h2>
              
              <div style={{
                marginBottom: '2rem'
              }}>
                <p style={{
                  fontSize: '1.1rem',
                  color: '#666',
                  lineHeight: '1.6',
                  marginBottom: '2rem'
                }}>
                  Ready to book your perfect getaway? We're here to help make your farmhouse experience unforgettable.
                </p>
              </div>

              {/* Contact Details */}
              <div style={{ marginBottom: '2.5rem' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '1.5rem',
                  padding: '1rem',
                  background: '#f8f8f8',
                  borderRadius: '10px'
                }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    background: '#D4AF37',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '1rem',
                    fontSize: '1.2rem'
                  }}>
                    📞
                  </div>
                  <div>
                    <h4 style={{
                      fontSize: '1.1rem',
                      color: '#8B4513',
                      margin: '0 0 0.25rem 0',
                      fontWeight: '600'
                    }}>Phone Numbers</h4>
                    <p style={{
                      margin: 0,
                      color: '#666',
                      fontSize: '0.95rem'
                    }}>
                      +91 7903962473 | +91 9211255393
                    </p>
                  </div>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '1.5rem',
                  padding: '1rem',
                  background: '#f8f8f8',
                  borderRadius: '10px'
                }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    background: '#D4AF37',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '1rem',
                    fontSize: '1.2rem'
                  }}>
                    ✉️
                  </div>
                  <div>
                    <h4 style={{
                      fontSize: '1.1rem',
                      color: '#8B4513',
                      margin: '0 0 0.25rem 0',
                      fontWeight: '600'
                    }}>Email Address</h4>
                    <p style={{
                      margin: 0,
                      color: '#666',
                      fontSize: '0.95rem'
                    }}>
                      aravalifarm@gmail.com
                    </p>
                  </div>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  marginBottom: '1.5rem',
                  padding: '1rem',
                  background: '#f8f8f8',
                  borderRadius: '10px'
                }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    background: '#D4AF37',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '1rem',
                    fontSize: '1.2rem',
                    flexShrink: 0
                  }}>
                    📍
                  </div>
                  <div>
                    <h4 style={{
                      fontSize: '1.1rem',
                      color: '#8B4513',
                      margin: '0 0 0.25rem 0',
                      fontWeight: '600'
                    }}>Location</h4>
                    <p style={{
                      margin: 0,
                      color: '#666',
                      fontSize: '0.95rem',
                      lineHeight: '1.4'
                    }}>
                      Plot no - 7A, Para, Pachgaon,<br />Gurugram, Haryana 122105
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp Button */}
              <a 
                href="https://wa.me/917903962473"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  background: '#25D366',
                  color: 'white',
                  padding: '1rem 1.5rem',
                  borderRadius: '10px',
                  textDecoration: 'none',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 12px rgba(37, 211, 102, 0.3)'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = '#20B358'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = '#25D366'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                <span style={{ marginRight: '0.5rem', fontSize: '1.2rem' }}>💬</span>
                WhatsApp Us
              </a>
            </div>

            {/* Contact Form */}
            <div style={{
              background: 'white',
              borderRadius: '20px',
              padding: '3rem',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
              border: '1px solid #f0f0f0'
            }}>
              <h2 style={{
                fontSize: '2rem',
                color: '#8B4513',
                marginBottom: '1.5rem',
              }}>
                Send us a Message
              </h2>

              {submitStatus === 'success' && (
                <div style={{
                  background: '#d4edda',
                  color: '#155724',
                  padding: '1rem',
                  borderRadius: '10px',
                  marginBottom: '1.5rem',
                  border: '1px solid #c3e6cb'
                }}>
                  ✅ Thank you! Your message has been sent successfully. We'll get back to you soon.
                </div>
              )}

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                  <div>
                    <label style={{
                      display: 'block',
                      fontSize: '0.95rem',
                      fontWeight: '600',
                      color: '#8B4513',
                      marginBottom: '0.5rem'
                    }}>Full Name *</label>
                    <input
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.875rem 1rem',
                        border: '2px solid #e0e0e0',
                        borderRadius: '10px',
                        fontSize: '1rem',
                        transition: 'all 0.3s ease',
                      }}
                      onFocus={(e) => e.target.style.borderColor = '#D4AF37'}
                      onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                      placeholder="Your full name"
                    />
                  </div>
                  
                  <div>
                    <label style={{
                      display: 'block',
                      fontSize: '0.95rem',
                      fontWeight: '600',
                      color: '#8B4513',
                      marginBottom: '0.5rem'
                    }}>Phone Number</label>
                    <input
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      style={{
                        width: '100%',
                        padding: '0.875rem 1rem',
                        border: '2px solid #e0e0e0',
                        borderRadius: '10px',
                        fontSize: '1rem',
                        transition: 'all 0.3s ease',
                      }}
                      onFocus={(e) => e.target.style.borderColor = '#D4AF37'}
                      onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                      placeholder="Your phone number"
                    />
                  </div>
                </div>

                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.95rem',
                    fontWeight: '600',
                    color: '#8B4513',
                    marginBottom: '0.5rem'
                  }}>Email Address *</label>
                  <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '0.875rem 1rem',
                      border: '2px solid #e0e0e0',
                      borderRadius: '10px',
                      fontSize: '1rem',
                      transition: 'all 0.3s ease',
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#D4AF37'}
                    onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.95rem',
                    fontWeight: '600',
                    color: '#8B4513',
                    marginBottom: '0.5rem'
                  }}>Subject</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '0.875rem 1rem',
                      border: '2px solid #e0e0e0',
                      borderRadius: '10px',
                      fontSize: '1rem',
                      transition: 'all 0.3s ease',
                      background: 'white'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#D4AF37'}
                    onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                  >
                    <option value="">Select a subject</option>
                    <option value="booking">Property Booking</option>
                    <option value="general">General Inquiry</option>
                    <option value="event">Event Planning</option>
                    <option value="support">Customer Support</option>
                  </select>
                </div>

                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.95rem',
                    fontWeight: '600',
                    color: '#8B4513',
                    marginBottom: '0.5rem'
                  }}>Message *</label>
                  <textarea
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '0.875rem 1rem',
                      border: '2px solid #e0e0e0',
                      borderRadius: '10px',
                      fontSize: '1rem',
                      transition: 'all 0.3s ease',
                      resize: 'vertical',
                      minHeight: '120px'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#D4AF37'}
                    onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                    placeholder="Tell us about your requirements, preferred dates, number of guests, or any special requests..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{
                    background: isSubmitting ? '#ccc' : 'linear-gradient(135deg, #8B4513 0%, #D4AF37 100%)',
                    color: 'white',
                    padding: '1rem 2rem',
                    borderRadius: '10px',
                    border: 'none',
                    fontSize: '1.1rem',
                    fontWeight: '600',
                    cursor: isSubmitting ? 'not-allowed' : 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 4px 12px rgba(139, 69, 19, 0.3)',
                    outline: 'none',
                  }}
                  onMouseOver={(e) => {
                    if (!isSubmitting) {
                      e.currentTarget.style.transform = 'translateY(-2px)'
                      e.currentTarget.style.boxShadow = '0 6px 16px rgba(139, 69, 19, 0.4)'
                    }
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(139, 69, 19, 0.3)'
                  }}
                >
                  {isSubmitting ? (
                    <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{
                        width: '20px',
                        height: '20px',
                        border: '2px solid #fff',
                        borderTop: '2px solid transparent',
                        borderRadius: '50%',
                        animation: 'spin 1s linear infinite',
                        marginRight: '0.5rem'
                      }}></span>
                      Sending...
                    </span>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section style={{
        padding: '4rem 0',
        background: 'white'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1rem'
        }}>
          <h2 style={{
            fontSize: '2.5rem',
            color: '#8B4513',
            textAlign: 'center',
            marginBottom: '3rem',
          }}>
            Find Us Here
          </h2>
          <div style={{
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
            height: '400px'
          }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.5089649756944!2d77.09483!3d28.4089!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d229b3ee1b2a7%3A0x8a1b3b8a2e6a8c8d!2sPara%2C%20Pachgaon%2C%20Gurugram%2C%20Haryana%20122105!5e0!3m2!1sen!2sin!4v1699123456789!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTopButton />

      {/* Loading Animation */}
      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        @media (max-width: 768px) {
          div[style*="gridTemplateColumns"] {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </div>
  )
}
