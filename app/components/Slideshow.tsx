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
    <div className="slideshow-container" style={{ position: 'relative', height: '100vh', marginTop: '0', marginLeft: '0', marginRight: '0', overflow: 'hidden', borderRadius: '0' }}>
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
                color: 'white',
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
              window.location.href = '/contact'
            }}
          >
            📱 Book Now
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        color: 'white',
        textShadow: '1px 1px 2px rgba(0,0,0,0.7)',
        animation: 'bounce 2s infinite'
      }}>
        <div style={{
          fontSize: '0.9rem',
          fontWeight: '500',
          marginBottom: '0.5rem',
          textAlign: 'center'
        }}>
          Scroll to explore
        </div>
        <div style={{
          width: '2px',
          height: '30px',
          background: 'rgba(255, 255, 255, 0.8)',
          borderRadius: '1px',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: '0',
            left: '0',
            width: '100%',
            height: '10px',
            background: 'white',
            borderRadius: '1px',
            animation: 'scrollIndicator 2s infinite'
          }}></div>
        </div>
      </div>
      
      {/* Responsive Design */}
      <style jsx>{`
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateX(-50%) translateY(0);
          }
          40% {
            transform: translateX(-50%) translateY(-10px);
          }
          60% {
            transform: translateX(-50%) translateY(-5px);
          }
        }
        
        @keyframes scrollIndicator {
          0% {
            transform: translateY(-10px);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateY(30px);
            opacity: 0;
          }
        }
        
        /* Slideshow responsive styles */
        @media (max-width: 1024px) {
          div[style*="height: 100vh"] {
            height: 100vh !important;
          }
          
          div[style*="marginTop: 0"] {
            margin-top: 0 !important;
          }
        }
        
        @media (max-width: 768px) {
          div[style*="height: 100vh"] {
            height: 100vh !important;
          }
          
          div[style*="marginTop: 0"] {
            margin-top: 0 !important;
          }
          
          div[style*="marginLeft: 0"] {
            margin-left: 0 !important;
          }
          
          div[style*="marginRight: 0"] {
            margin-right: 0 !important;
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
          div[style*="height: 100vh"] {
            height: 100vh !important;
          }
          
          div[style*="marginTop: 0"] {
            margin-top: 0 !important;
          }
          
          div[style*="marginLeft: 0"] {
            margin-left: 0 !important;
          }
          
          div[style*="marginRight: 0"] {
            margin-right: 0 !important;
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
