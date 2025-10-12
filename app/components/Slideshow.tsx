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
    <div className="slideshow-container" style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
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
                background: '#D4AF37',
                marginBottom: '1rem'
              }}></div>
              <p style={{
                color: '#D4AF37',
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
              background: '#D4AF37',
              color: 'white',
              padding: '0.75rem 2rem',
              fontSize: '1.125rem',
              fontWeight: '500',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              const target = e.target as HTMLButtonElement
              target.style.background = '#B8941F'
            }}
            onMouseOut={(e) => {
              const target = e.target as HTMLButtonElement
              target.style.background = '#D4AF37'
            }}
          >
            Book Now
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
    </div>
  )
}

export default Slideshow
