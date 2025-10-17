'use client'

import { useState, useEffect } from 'react'

const Slideshow = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  // Use your images from the public folder
  const slides = [
    { image: '/WaterFountain1.jpg', alt: 'Garden Sitting Area' },
    { image: '/King_Room61.jpg', alt: 'King Room' },
    { image: '/LivingRoom31.jpg', alt: 'Living Room' },
    { image: '/SittingArea21.jpg', alt: 'Pool Sitting Area' },
    { image: '/TVunit.JPG', alt: 'Water Fountain' }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length)
    }, 5000) // every 5 seconds
    return () => clearInterval(timer)
  }, [slides.length])

  return (
    <div className="slideshow-container" style={{ position: 'relative', height: '80vh', marginTop: '120px', marginLeft: '5%', marginRight: '5%', overflow: 'hidden', borderRadius: '20px' }}>
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`slide ${index === currentSlide ? 'active' : ''}`}
          style={{
            backgroundImage: `url(${slide.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: index === currentSlide ? 1 : 0,
            transition: 'opacity 1s ease-in-out'
          }}
        >
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.3)'
          }}></div>
        </div>
      ))}

      {/* Overlay content */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{
          textAlign: 'center',
          color: 'white',
          padding: '0 1rem'
        }}>
          <div style={{ marginBottom: '2rem' }}>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}>
              <img
                src="/unnamed-removebg-preview.png"
                alt="Aravali Farm Logo"
                style={{
                  width: '120px',
                  height: '120px',
                  objectFit: 'contain',
                  marginBottom: '1rem'
                }}
              />
              <h1 style={{
                fontSize: 'clamp(2rem, 6vw, 4rem)',
                letterSpacing: '0.15em'
              }}>
                ARAVALI FARM
              </h1>
              <div style={{
                width: '8rem',
                height: '1px',
                background: '#8B4513',
                marginBottom: '1rem'
              }}></div>
              <p style={{
                color: '#8B4513',
                fontSize: 'clamp(1rem, 3vw, 1.25rem)',
                letterSpacing: '0.1em',
                fontWeight: '300'
              }}>
                Luxury • Nature • Celebration
              </p>
            </div>
          </div>

          <button
            style={{
              background: '#8B4513',
              color: 'white',
              padding: '0.75rem 2rem',
              fontSize: '1.125rem',
              fontWeight: '500',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              borderRadius: '8px'
            }}
            onMouseOver={(e) => {
              const target = e.target as HTMLButtonElement
              target.style.background = '#A0522D'
              target.style.transform = 'translateY(-2px)'
              target.style.boxShadow = '0 8px 25px rgba(139, 69, 19, 0.3)'
            }}
            onMouseOut={(e) => {
              const target = e.target as HTMLButtonElement
              target.style.background = '#8B4513'
              target.style.transform = 'translateY(0)'
              target.style.boxShadow = 'none'
            }}
            onClick={() => {
              window.open('https://wa.me/917903962473?text=Hi! I would like to book a stay at Aravali Farm. Please provide me with more details.', '_blank')
            }}
          >
            📱 Book Now
          </button>
        </div>
      </div>

      {/* Slide indicators */}
      <div style={{
        position: 'absolute',
        bottom: '2rem',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '0.5rem'
      }}>
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              border: 'none',
              background: index === currentSlide ? '#D4AF37' : 'rgba(255, 255, 255, 0.5)',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          />
        ))}
      </div>
      
      {/* Responsive Design */}
      <style jsx>{`
        /* Slideshow responsive styles */
        @media (max-width: 1024px) {
          div[style*="height: 80vh"] {
            height: 70vh !important;
          }
          
          div[style*="marginTop: 120px"] {
            margin-top: 100px !important;
          }
        }
        
        @media (max-width: 768px) {
          div[style*="height: 80vh"] {
            height: 60vh !important;
          }
          
          div[style*="marginTop: 120px"] {
            margin-top: 80px !important;
          }
          
          div[style*="marginLeft: 5%"] {
            margin-left: 2% !important;
          }
          
          div[style*="marginRight: 5%"] {
            margin-right: 2% !important;
          }
          
          h1[style*="fontSize: clamp(3rem, 8vw, 6rem)"] {
            font-size: clamp(2rem, 6vw, 4rem) !important;
          }
          
          p[style*="fontSize: clamp(1.2rem, 3vw, 1.8rem)"] {
            font-size: clamp(1rem, 2.5vw, 1.4rem) !important;
          }
          
          button[style*="fontSize: clamp(1rem, 2.5vw, 1.3rem)"] {
            font-size: clamp(0.9rem, 2vw, 1.1rem) !important;
          }
        }
        
        @media (max-width: 480px) {
          div[style*="height: 80vh"] {
            height: 50vh !important;
          }
          
          div[style*="marginTop: 120px"] {
            margin-top: 70px !important;
          }
          
          div[style*="marginLeft: 5%"] {
            margin-left: 1% !important;
          }
          
          div[style*="marginRight: 5%"] {
            margin-right: 1% !important;
          }
          
          h1[style*="fontSize: clamp(3rem, 8vw, 6rem)"] {
            font-size: clamp(1.5rem, 5vw, 3rem) !important;
          }
          
          p[style*="fontSize: clamp(1.2rem, 3vw, 1.8rem)"] {
            font-size: clamp(0.9rem, 2vw, 1.2rem) !important;
          }
          
          button[style*="fontSize: clamp(1rem, 2.5vw, 1.3rem)"] {
            font-size: clamp(0.8rem, 1.8vw, 1rem) !important;
            padding: 0.8rem 1.5rem !important;
          }
        }
      `}</style>
    </div>
  )
}

export default Slideshow
