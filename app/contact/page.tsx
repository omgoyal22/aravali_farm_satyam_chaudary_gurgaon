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
      
      {/* Simple Header Section */}
      <section style={{
        paddingTop: '120px',
        paddingBottom: '3rem',
        textAlign: 'center'
      }}>
        <h1 style={{
          fontSize: 'clamp(2rem, 5vw, 3rem)',
          fontWeight: '600',
          textAlign: 'center',
          marginBottom: '1rem',
          color: '#8B4513',
          fontFamily: 'sans-serif'
        }}>
          Get In Touch
        </h1>
      </section>

      {/* Main Content */}
      <section style={{
        padding: '4rem 0',
        background: '#f8f9fa',
        position: 'relative'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '0 1rem',
          width: '100%',
          boxSizing: 'border-box'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '3rem',
            alignItems: 'start',
            width: '100%',
            maxWidth: '100%',
            boxSizing: 'border-box'
          }}>
            {/* Contact Information */}
            <div style={{
              background: 'white',
              borderRadius: '24px',
              padding: '3.5rem',
              boxShadow: '0 20px 40px rgba(139, 69, 19, 0.1)',
              border: '1px solid rgba(139, 69, 19, 0.1)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* Decorative background */}
              <div style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: '200px',
                height: '200px',
                background: 'linear-gradient(135deg, rgba(139, 69, 19, 0.05) 0%, rgba(160, 82, 45, 0.05) 100%)',
                borderRadius: '50%',
                transform: 'translate(50%, -50%)'
              }}></div>
              
              <h2 style={{
                fontSize: '2.2rem',
                color: '#8B4513',
                marginBottom: '1rem',
                fontWeight: '600',
                position: 'relative',
                zIndex: 1
              }}>
                Contact Information
              </h2>
              <div style={{
                width: '60px',
                height: '3px',
                background: 'linear-gradient(90deg, #8B4513 0%, #A0522D 100%)',
                borderRadius: '2px',
                marginBottom: '2rem'
              }}></div>
              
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
              <div style={{ marginBottom: '2.5rem', position: 'relative', zIndex: 1 }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '1.5rem',
                  padding: '1.5rem',
                  background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
                  borderRadius: '16px',
                  border: '1px solid rgba(139, 69, 19, 0.1)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(139, 69, 19, 0.15)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    background: 'linear-gradient(135deg, #8B4513 0%, #A0522D 100%)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '1.5rem',
                    fontSize: '1.4rem',
                    boxShadow: '0 4px 12px rgba(139, 69, 19, 0.3)'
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
                  padding: '1.5rem',
                  background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
                  borderRadius: '16px',
                  border: '1px solid rgba(139, 69, 19, 0.1)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(139, 69, 19, 0.15)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    background: 'linear-gradient(135deg, #8B4513 0%, #A0522D 100%)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '1.5rem',
                    fontSize: '1.4rem',
                    boxShadow: '0 4px 12px rgba(139, 69, 19, 0.3)'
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
                  padding: '1.5rem',
                  background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
                  borderRadius: '16px',
                  border: '1px solid rgba(139, 69, 19, 0.1)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(139, 69, 19, 0.15)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    background: 'linear-gradient(135deg, #8B4513 0%, #A0522D 100%)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '1.5rem',
                    fontSize: '1.4rem',
                    flexShrink: 0,
                    boxShadow: '0 4px 12px rgba(139, 69, 19, 0.3)'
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
                  background: 'linear-gradient(135deg, #25D366 0%, #20B358 100%)',
                  color: 'white',
                  padding: '1.2rem 2rem',
                  borderRadius: '16px',
                  textDecoration: 'none',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 8px 20px rgba(37, 211, 102, 0.4)',
                  position: 'relative',
                  zIndex: 1
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, #20B358 0%, #1A9A4A 100%)'
                  e.currentTarget.style.transform = 'translateY(-3px)'
                  e.currentTarget.style.boxShadow = '0 12px 30px rgba(37, 211, 102, 0.5)'
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, #25D366 0%, #20B358 100%)'
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(37, 211, 102, 0.4)'
                }}
              >
                <span style={{ marginRight: '0.75rem', fontSize: '1.3rem' }}>💬</span>
                WhatsApp Us
              </a>
            </div>

            {/* Contact Form */}
            <div style={{
              background: 'white',
              borderRadius: '24px',
              padding: '3.5rem',
              boxShadow: '0 20px 40px rgba(139, 69, 19, 0.1)',
              border: '1px solid rgba(139, 69, 19, 0.1)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* Decorative background */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '200px',
                height: '200px',
                background: 'linear-gradient(135deg, rgba(139, 69, 19, 0.05) 0%, rgba(160, 82, 45, 0.05) 100%)',
                borderRadius: '50%',
                transform: 'translate(-50%, -50%)'
              }}></div>
              
              <h2 style={{
                fontSize: '2.2rem',
                color: '#8B4513',
                marginBottom: '1rem',
                fontWeight: '600',
                position: 'relative',
                zIndex: 1
              }}>
                Send us a Message
              </h2>
              <div style={{
                width: '60px',
                height: '3px',
                background: 'linear-gradient(90deg, #8B4513 0%, #A0522D 100%)',
                borderRadius: '2px',
                marginBottom: '2rem'
              }}></div>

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
                        padding: '1rem 1.25rem',
                        border: '2px solid rgba(139, 69, 19, 0.2)',
                        borderRadius: '12px',
                        fontSize: '1rem',
                        transition: 'all 0.3s ease',
                        background: '#fafafa',
                        fontFamily: 'inherit'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#8B4513';
                        e.target.style.background = 'white';
                        e.target.style.boxShadow = '0 0 0 3px rgba(139, 69, 19, 0.1)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = 'rgba(139, 69, 19, 0.2)';
                        e.target.style.background = '#fafafa';
                        e.target.style.boxShadow = 'none';
                      }}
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
                    background: isSubmitting ? '#ccc' : 'linear-gradient(135deg, #8B4513 0%, #A0522D 100%)',
                    color: 'white',
                    padding: '1.2rem 2.5rem',
                    borderRadius: '16px',
                    border: 'none',
                    fontSize: '1.1rem',
                    fontWeight: '600',
                    cursor: isSubmitting ? 'not-allowed' : 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 8px 20px rgba(139, 69, 19, 0.4)',
                    outline: 'none',
                    position: 'relative',
                    zIndex: 1
                  }}
                  onMouseOver={(e) => {
                    if (!isSubmitting) {
                      e.currentTarget.style.transform = 'translateY(-3px)'
                      e.currentTarget.style.boxShadow = '0 12px 30px rgba(139, 69, 19, 0.5)'
                    }
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = '0 8px 20px rgba(139, 69, 19, 0.4)'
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
        background: 'white',
        position: 'relative'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1rem'
        }}>
          <h2 style={{
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            color: '#8B4513',
            textAlign: 'center',
            marginBottom: '1rem',
            fontWeight: '600'
          }}>
            Find Us Here
          </h2>
          <div style={{
            width: '80px',
            height: '3px',
            background: 'linear-gradient(90deg, #8B4513 0%, #A0522D 100%)',
            borderRadius: '2px',
            margin: '0 auto 3rem'
          }}></div>
          <div style={{
            borderRadius: '24px',
            overflow: 'hidden',
            boxShadow: '0 20px 40px rgba(139, 69, 19, 0.2)',
            height: '450px',
            border: '3px solid rgba(139, 69, 19, 0.1)'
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

      {/* Responsive Design */}
      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        /* Prevent horizontal overflow */
        * {
          box-sizing: border-box;
        }
        
        body {
          overflow-x: hidden;
        }
        
        /* Contact page responsive styles */
        @media (max-width: 1024px) {
          div[style*="gridTemplateColumns: repeat(auto-fit, minmax(400px, 1fr))"] {
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)) !important;
            gap: 2rem !important;
            padding: 0 1rem !important;
          }
          
          div[style*="gridTemplateColumns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
        
        @media (max-width: 768px) {
          div[style*="gridTemplateColumns: repeat(auto-fit, minmax(400px, 1fr))"] {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
            padding: 0 1rem !important;
            max-width: 100% !important;
            width: 100% !important;
          }
          
          div[style*="gridTemplateColumns"] {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
          
          div[style*="gridTemplateColumns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
          }
          
          div[style*="height: 450px"] {
            height: 300px !important;
          }
          
          h1[style*="fontSize: clamp(2rem, 5vw, 3rem)"] {
            font-size: clamp(1.5rem, 4vw, 2.5rem) !important;
          }
          
          h2[style*="fontSize: clamp(2rem, 5vw, 3rem)"] {
            font-size: clamp(1.5rem, 4vw, 2.5rem) !important;
          }
          
          div[style*="padding: 3.5rem"] {
            padding: 2rem !important;
          }
          
          div[style*="padding: 4rem 0"] {
            padding: 3rem 0 !important;
          }
        }
        
        @media (max-width: 480px) {
          div[style*="gridTemplateColumns: repeat(auto-fit, minmax(300px, 1fr))"] {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
            padding: 0 0.75rem !important;
            max-width: 100% !important;
            width: 100% !important;
          }
          
          div[style*="padding: 4rem 0"] {
            padding: 2rem 0 !important;
          }
          
          div[style*="padding: 6rem 0"] {
            padding: 3rem 0 !important;
          }
          
          div[style*="height: 450px"] {
            height: 250px !important;
          }
          
          div[style*="padding: 2rem"] {
            padding: 1rem !important;
          }
          
          div[style*="padding: 3.5rem"] {
            padding: 1.5rem !important;
          }
          
          div[style*="padding: 1.5rem"] {
            padding: 1rem !important;
          }
          
          p[style*="fontSize: 1.1rem"] {
            font-size: 1rem !important;
          }
          
          p[style*="fontSize: 0.95rem"] {
            font-size: 0.9rem !important;
          }
          
          h4[style*="fontSize: 1.1rem"] {
            font-size: 1rem !important;
          }
          
          /* Fix card cutoff issues */
          div[style*="display: flex"] {
            flex-direction: column !important;
            align-items: flex-start !important;
          }
          
          div[style*="marginBottom: 1.5rem"] {
            margin-bottom: 1rem !important;
          }
          
          div[style*="width: 60px"] {
            width: 50px !important;
            height: 50px !important;
          }
          
          div[style*="marginRight: 1.5rem"] {
            margin-right: 1rem !important;
            margin-bottom: 0.75rem !important;
          }
        }
        
        @media (max-width: 360px) {
          div[style*="gridTemplateColumns: repeat(auto-fit, minmax(300px, 1fr))"] {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
            padding: 0 0.5rem !important;
            max-width: 100% !important;
            width: 100% !important;
          }
          
          div[style*="padding: 3.5rem"] {
            padding: 1rem !important;
          }
          
          div[style*="padding: 1.5rem"] {
            padding: 0.75rem !important;
          }
          
          h1[style*="fontSize: clamp(2rem, 5vw, 3rem)"] {
            font-size: clamp(1.25rem, 3vw, 2rem) !important;
          }
          
          h2[style*="fontSize: clamp(2rem, 5vw, 3rem)"] {
            font-size: clamp(1.25rem, 3vw, 2rem) !important;
          }
          
          /* Extra small mobile fixes */
          div[style*="display: flex"] {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
          }
          
          div[style*="width: 60px"] {
            width: 45px !important;
            height: 45px !important;
          }
          
          div[style*="marginRight: 1.5rem"] {
            margin-right: 0 !important;
            margin-bottom: 0.5rem !important;
          }
          
          div[style*="marginBottom: 1.5rem"] {
            margin-bottom: 0.75rem !important;
          }
        }
        
        @media (max-width: 320px) {
          div[style*="gridTemplateColumns: repeat(auto-fit, minmax(300px, 1fr))"] {
            grid-template-columns: 1fr !important;
            gap: 0.75rem !important;
            padding: 0 0.25rem !important;
            max-width: 100% !important;
            width: 100% !important;
          }
          
          div[style*="padding: 3.5rem"] {
            padding: 0.75rem !important;
          }
          
          div[style*="padding: 1.5rem"] {
            padding: 0.75rem !important;
          }
          
          div[style*="padding: 2rem"] {
            padding: 0.75rem !important;
          }
          
          h1[style*="fontSize: clamp(2rem, 5vw, 3rem)"] {
            font-size: clamp(1rem, 3vw, 1.5rem) !important;
          }
          
          h2[style*="fontSize: clamp(2rem, 5vw, 3rem)"] {
            font-size: clamp(1rem, 3vw, 1.5rem) !important;
          }
          
          div[style*="display: flex"] {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
          }
          
          div[style*="width: 60px"] {
            width: 40px !important;
            height: 40px !important;
          }
          
          div[style*="marginRight: 1.5rem"] {
            margin-right: 0 !important;
            margin-bottom: 0.5rem !important;
          }
          
          div[style*="marginBottom: 1.5rem"] {
            margin-bottom: 0.5rem !important;
          }
          
          p[style*="fontSize: 1.1rem"] {
            font-size: 0.9rem !important;
          }
          
          p[style*="fontSize: 0.95rem"] {
            font-size: 0.85rem !important;
          }
          
          h4[style*="fontSize: 1.1rem"] {
            font-size: 0.9rem !important;
          }
        }
      `}</style>
    </div>
  )
}
