'use client'

import { useState } from 'react'

const Themes = () => {
  const themes = [
    {
      id: 1,
  title: "Birthday Celebration Venue",
  subtitle: "Perfect for Memorable Birthdays",
  description: "Celebrate your special day at our stunning venue. We offer a spacious area, delicious food, and a vibrant atmosphere, perfect for hosting unforgettable birthday parties with family and friends.",
  image: "/images/birthday.jpeg",
  buttonText: "BOOK YOUR PARTY",
  layout: "left"
    },
    {
      id: 2,
      title: "Coporate Party",
      subtitle: "The Perfect Venue for Your Next Corporate Event",
      description: "Host your corporate party in the serene beauty of our farm. Enjoy open spaces, lush greenery, and a refreshing outdoor ambiance—ideal for team-building, celebrations, and company gatherings. Create lasting memories with your colleagues in a setting that blends nature and comfort perfectly.",
      image: "/images/PoolLaw.jpeg",
      buttonText: "BOOK SHOOT",
      layout: "right"
    },
    {
      id: 3,
      title: "Bachelor Parties",
      subtitle: "Celebrate the Groom-to-Be in Style",
      description: "Make your bachelor party unforgettable at our beautiful farm. Enjoy wide-open spaces, fun outdoor activities, and a relaxed natural vibe—perfect for bonding with friends before the big day. Whether you want a lively celebration or a laid-back getaway, our farm offers the ideal setting for your ultimate pre-wedding bash.",
      image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      buttonText: "PLAN EVENT",
      layout: "left"
    },
    {
      id: 4,
      title: "Family & Friends Parties",
      subtitle: "Celebrate Life’s Special Moments Together",
      description: "Gather your loved ones and make memories that last at our scenic farm. Whether it’s a birthday, anniversary, reunion, or just a weekend get-together, our open spaces and peaceful surroundings create the perfect backdrop for fun, laughter, and togetherness. Enjoy nature, good food, and great company—all in one beautiful place.",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      buttonText: "JOIN SESSION",
      layout: "right"
    }
  ]

  return (
    <section id="themes" style={{
      padding: '4rem 0',
      background: '#f8f8f8'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 1rem'
      }}>
        {/* Section Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '4rem'
        }}>
          <h2 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            color: '#8B4513',
            marginBottom: '1rem',
            letterSpacing: '0.05em',
            fontFamily: 'sans-serif'
          }}>
            Our Services
          </h2>
          <div style={{
            width: '6rem',
            height: '2px',
            background: '#D4AF37',
            margin: '0 auto 1rem',
            fontFamily: 'Peach Brown,sans-serif'
          }}></div>
          <p style={{
            fontSize: '1.125rem',
            color: '#666',
            lineHeight: '1.7',
            marginBottom: '2rem',
            maxWidth: '400px',
            margin: '0 auto',
            fontFamily: 'sans-serif'
          }}>
            Experience our beautiful property through various services - from comfortable stays to memorable events, creative shoots to wellness activities
          </p>
        </div>

        {/* Theme Cards */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '6rem'
        }}>
          {themes.map((theme, index) => (
            <div key={theme.id} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '3rem',
              flexDirection: theme.layout === 'right' ? 'row-reverse' : 'row',
              minHeight: '400px'
            }} className="theme-card">
              {/* Image Section */}
              <div style={{
                flex: '1',
                position: 'relative',
                height: '400px',
                borderRadius: '8px',
                overflow: 'hidden',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
              }}>
                <img 
                  src={theme.image}
                  alt={theme.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center',
                    transition: 'transform 0.3s ease'
                  }}
                  className="theme-image"
                />
              </div>

              {/* Content Section */}
              <div style={{
                flex: '1',
                padding: '2rem',
                textAlign: theme.layout === 'right' ? 'right' : 'left'
              }}>
                <h3 style={{
                  fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                  color: '#8B4513',
                  marginBottom: '0.5rem',
                  lineHeight: '1.2',
                  fontFamily: 'Peach Brown, sans-serif'
                }}>
                  {theme.title}
                </h3>

                <h4 style={{
                  fontSize: '1rem',
                  color: '#8B4513',
                  marginBottom: '1.5rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  fontWeight: '500',
                  fontFamily: 'sans-serif'
                }}>
                  {theme.subtitle}
                </h4>

                <p style={{
                  fontSize: '1.125rem',
                  color: '#666',
                  lineHeight: '1.7',
                  marginBottom: '2rem',
                  maxWidth: '400px',
                  margin: index % 2 === 1 ? '0 0 2rem auto' : '0 0 2rem 0',  // Correctly using index here
                  fontFamily: 'sans-serif'
                }}>
                  {theme.description}
                </p>

                <button style={{
                  background: '#8B4513',
                  color: 'white',
                  padding: '0.75rem 2rem',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  letterSpacing: '0.1em',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textTransform: 'uppercase',
                  borderRadius: '6px'
                }}
                onMouseOver={(e) => {
                  const target = e.target as HTMLButtonElement;
                  target.style.background = '#D4AF37';
                  target.style.transform = 'translateY(-2px)';
                  target.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.2)';
                }}
                onMouseOut={(e) => {
                  const target = e.target as HTMLButtonElement;
                  target.style.background = '#8B4513';
                  target.style.transform = 'translateY(0)';
                  target.style.boxShadow = 'none';
                }}
                onClick={() => {
                  const message = `Hi! I'm interested in ${theme.title.toLowerCase()} at Aravali Farm. Please provide me with more details and availability.`;
                  window.open(`https://wa.me/917903962473?text=${encodeURIComponent(message)}`, '_blank');
                }}>
                  📱 {theme.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
      
      {/* Responsive Design */}
      <style jsx>{`
        /* Themes component responsive styles */
        @media (max-width: 1024px) {
          div[style*="gridTemplateColumns: repeat(auto-fit, minmax(300px, 1fr))"] {
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)) !important;
            gap: 2rem !important;
          }
          
          div[style*="padding: 6rem 0"] {
            padding: 4rem 0 !important;
          }
        }
        
        @media (max-width: 768px) {
          div[style*="gridTemplateColumns: repeat(auto-fit, minmax(300px, 1fr))"] {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
          
          div[style*="padding: 6rem 0"] {
            padding: 3rem 0 !important;
          }
          
          h2[style*="fontSize: clamp(2.5rem, 6vw, 4rem)"] {
            font-size: clamp(2rem, 5vw, 3rem) !important;
          }
          
          div[style*="padding: 2rem"] {
            padding: 1.5rem !important;
          }
        }
        
        @media (max-width: 480px) {
          div[style*="gridTemplateColumns: repeat(auto-fit, minmax(300px, 1fr))"] {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
          }
          
          div[style*="padding: 6rem 0"] {
            padding: 2rem 0 !important;
          }
          
          h2[style*="fontSize: clamp(2.5rem, 6vw, 4rem)"] {
            font-size: clamp(1.5rem, 4vw, 2.5rem) !important;
          }
          
          div[style*="padding: 2rem"] {
            padding: 1rem !important;
          }
          
          h3[style*="fontSize: 1.5rem"] {
            font-size: 1.25rem !important;
          }
          
          p[style*="fontSize: 1rem"] {
            font-size: 0.9rem !important;
          }
          
          button[style*="fontSize: 1rem"] {
            font-size: 0.9rem !important;
            padding: 0.8rem 1.5rem !important;
          }
        }
      `}</style>
    </section>
  )
}

export default Themes;
