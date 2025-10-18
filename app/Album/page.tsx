'use client'

import { useState } from 'react'
import Navigationforgallery from '@/app/components/Navigationforgallery'
import Footer from '@/app/components/Footer'
import ImageModal from '@/app/components/ImageModal'
import ScrollToTopButton from '@/app/components/ScrollToTopButton'

interface Property {
  id: number;
  title: string;
  location: string;
  price: string;
  bedrooms: number;
  bathrooms: number;
  images: string[];
  description: string;
}

export default function AlbumPage() {
  const [location, setLocation] = useState<'gurgaon' | 'noida'>('gurgaon')
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null)

  // Different properties with their image collections
  const properties: Property[] = [
    {
      id: 1,
      title: "Aravali Farm - Luxury Villa with Pool",
      location: "Gurgaon · Sector 135",
      price: "₹25,000 / night",
      bedrooms: 3,
      bathrooms: 3,
      images: [
        "/images/noida1.jpg",
        "/King_Room61.jpg",
        "/LivingRoom31.jpg",
        "/SittingArea21.jpg",
        "/Kitchen 2.JPG",
        "/Pool WIth Water Front View .png",
        "/WaterFountain1.jpg",
        "/TVunit.JPG"
      ],
      description: "Experience luxury in our premium Aravali Farm villa with stunning pool views and modern amenities."
    },
    {
      id: 2,
      title: "Night Farmhouse - Evening Paradise",
      location: "Noida · Sector 135",
      price: "₹22,000 / night",
      bedrooms: 2,
      bathrooms: 2,
      images: [
        "/images/noida2.jpg",
        "/King_Room6.JPG",
        "/Living Room 3.JPG",
        "/Sitting Area 2.JPG",
        "/Kitchen 3.JPG",
        "/Pool WIth Water Front View  (1).png",
        "/images/birthday.jpeg",
        "/images/PoolLaw.jpeg"
      ],
      description: "Perfect for evening gatherings with beautiful night lighting and cozy interiors."
    },
    {
      id: 3,
      title: "Penthouse Suite - Modern Luxury",
      location: "Gurgaon · Sector 137",
      price: "₹35,000 / night",
      bedrooms: 4,
      bathrooms: 4,
      images: [
        "/images/noida3.jpg",
        "/King_Room6 (1).jpg",
        "/LivingRoom31.jpg",
        "/SittingArea21.jpg",
        "/Kitchen 2.JPG",
        "/Pool WIth Water Front View .png",
        "/WaterFountain1.jpg",
        "/TVunit.JPG"
      ],
      description: "Ultimate luxury penthouse with panoramic views and premium amenities."
    },
    {
      id: 4,
      title: "Garden Villa - Nature's Retreat",
      location: "Noida · Sector 135",
      price: "₹18,000 / night",
      bedrooms: 2,
      bathrooms: 2,
      images: [
        "/images/noida1.jpg",
        "/King_Room61.jpg",
        "/LivingRoom31.jpg",
        "/SittingArea21.jpg",
        "/Kitchen 2.JPG",
        "/Pool WIth Water Front View .png",
        "/WaterFountain1.jpg",
        "/TVunit.JPG"
      ],
      description: "Surrounded by lush gardens, perfect for a peaceful retreat in nature."
    }
  ]

  const openModal = (imageSrc: string, property: Property) => {
    const index = property.images.findIndex(img => img === imageSrc)
    setCurrentImageIndex(index)
    setSelectedImage(imageSrc)
    setSelectedProperty(property)
  }

  const closeModal = () => {
    setSelectedImage(null)
    setSelectedProperty(null)
  }

  const nextImage = () => {
    if (selectedProperty) {
      const nextIndex = (currentImageIndex + 1) % selectedProperty.images.length
      setCurrentImageIndex(nextIndex)
      setSelectedImage(selectedProperty.images[nextIndex])
    }
  }

  const prevImage = () => {
    if (selectedProperty) {
      const prevIndex = currentImageIndex === 0 ? selectedProperty.images.length - 1 : currentImageIndex - 1
      setCurrentImageIndex(prevIndex)
      setSelectedImage(selectedProperty.images[prevIndex])
    }
  }

  return (
    <main className="bg-white">
      <Navigationforgallery location={location} setLocation={setLocation} />
      
      <div style={{
        paddingTop: '80px', // Account for fixed navigation
        minHeight: '100vh'
      }}>
        {/* Simple Photo Album Header */}
        <section style={{
          paddingTop: '80px',
          paddingBottom: '1rem',
          background: 'white',
          textAlign: 'center'
        }}>
          <div style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '0 1rem'
          }}>
            <h1 style={{
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              fontWeight: '600',
              textAlign: 'center',
              marginBottom: '0',
              color: '#8B4513',
              fontFamily: 'sans-serif'
            }}>
              Photo Album
            </h1>
          </div>
        </section>

        {/* Properties Grid */}
        <section style={{
          padding: '4rem 0',
          background: '#f8f8f8'
        }}>
          <div style={{
            maxWidth: '1400px',
            margin: '0 auto',
            padding: '0 1rem'
          }}>
            <div style={{
              display: 'grid',
              gap: '3rem',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              justifyContent: 'center',
              width: '100%',
              maxWidth: '100%',
              boxSizing: 'border-box'
            }}>
              {properties.map((property) => (
                <div
                  key={property.id}
                  style={{
                    background: 'white',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
                    border: '1px solid #f0f0f0',
                    transition: 'all 0.3s ease',
                    position: 'relative'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.15)';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.1)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  {/* Simple Property Name */}
                  <div style={{
                    padding: '1.5rem 1.5rem 1rem',
                    background: '#8B4513',
                    color: 'white',
                    textAlign: 'center'
                  }}>
                    <h3 style={{
                      fontSize: '1.5rem',
                      fontWeight: '600',
                      margin: 0,
                      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
                    }}>
                      {property.title}
                    </h3>
                  </div>

                  {/* Simple Image Grid */}
                  <div style={{
                    padding: '1.5rem',
                    cursor: 'pointer'
                  }}>
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: '2fr 1fr',
                      gap: '0.5rem',
                      height: '400px',
                      borderRadius: '8px',
                      overflow: 'hidden'
                    }}>
                      {/* Main Large Image - Left Side */}
                      <div
                        onClick={() => openModal(property.images[0], property)}
                        style={{
                          position: 'relative',
                          height: '100%',
                          cursor: 'pointer',
                          transition: 'transform 0.3s ease',
                          borderRadius: '8px 0 0 8px',
                          overflow: 'hidden',
                          background: '#f8f8f8'
                        }}
                        onMouseOver={(e) => {
                          e.currentTarget.style.transform = 'scale(1.02)'
                        }}
                        onMouseOut={(e) => {
                          e.currentTarget.style.transform = 'scale(1)'
                        }}
                      >
                        <img
                          src={property.images[0]}
                          alt="Main property image"
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            objectPosition: 'center'
                          }}
                        />
                      </div>

                      {/* Right Side - Two Images Stacked */}
                      <div style={{
                        display: 'grid',
                        gridTemplateRows: '1fr 1fr',
                        gap: '0.5rem',
                        height: '100%',
                        minHeight: '0'
                      }}>
                        {/* Top Right Image */}
                        {property.images[1] && (
                          <div
                            onClick={() => openModal(property.images[1], property)}
                            style={{
                              position: 'relative',
                              height: '100%',
                              cursor: 'pointer',
                              transition: 'transform 0.3s ease',
                              borderRadius: '0 8px 0 0',
                              overflow: 'hidden',
                              background: '#f8f8f8'
                            }}
                            onMouseOver={(e) => {
                              e.currentTarget.style.transform = 'scale(1.02)'
                            }}
                            onMouseOut={(e) => {
                              e.currentTarget.style.transform = 'scale(1)'
                            }}
                          >
                            <img
                              src={property.images[1]}
                              alt="Property image 2"
                              style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                objectPosition: 'center'
                              }}
                            />
                          </div>
                        )}

                        {/* Bottom Right Image with +3 More overlay */}
                        {property.images[2] && (
                          <div
                            onClick={() => openModal(property.images[2], property)}
                            style={{
                              position: 'relative',
                              height: '100%',
                              minHeight: '180px',
                              cursor: 'pointer',
                              transition: 'transform 0.3s ease',
                              borderRadius: '0 0 8px 0',
                              overflow: 'hidden',
                              background: '#f8f8f8'
                            }}
                            onMouseOver={(e) => {
                              e.currentTarget.style.transform = 'scale(1.02)'
                            }}
                            onMouseOut={(e) => {
                              e.currentTarget.style.transform = 'scale(1)'
                            }}
                          >
                            <img
                              src={property.images[2]}
                              alt="Property image 3"
                              style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                objectPosition: 'center'
                              }}
                            />
                            
                            {/* +3 More Overlay */}
                            {property.images.length > 3 && (
                              <div style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: 0,
                                background: 'rgba(0, 0, 0, 0.6)',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'white',
                                textAlign: 'center',
                                zIndex: 5
                              }}>
                                <div style={{
                                  fontSize: '1.2rem',
                                  fontWeight: 'bold',
                                  marginBottom: '0.5rem'
                                }}>
                                  +{property.images.length - 3} More
                                </div>
                              </div>
                            )}
                            
                            {/* View photos button in corner */}
                            {property.images.length > 3 && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  openModal(property.images[0], property);
                                }}
                                style={{
                                  position: 'absolute',
                                  bottom: '8px',
                                  right: '8px',
                                  background: 'white',
                                  color: '#333',
                                  border: 'none',
                                  padding: '0.4rem 0.8rem',
                                  borderRadius: '4px',
                                  fontSize: '0.8rem',
                                  fontWeight: '600',
                                  cursor: 'pointer',
                                  transition: 'all 0.3s ease',
                                  boxShadow: '0 2px 6px rgba(0, 0, 0, 0.2)',
                                  zIndex: 20
                                }}
                                onMouseOver={(e) => {
                                  e.currentTarget.style.background = '#f0f0f0';
                                  e.currentTarget.style.transform = 'scale(1.05)';
                                  e.currentTarget.style.boxShadow = '0 3px 8px rgba(0, 0, 0, 0.3)';
                                }}
                                onMouseOut={(e) => {
                                  e.currentTarget.style.background = 'white';
                                  e.currentTarget.style.transform = 'scale(1)';
                                  e.currentTarget.style.boxShadow = '0 2px 6px rgba(0, 0, 0, 0.2)';
                                }}
                              >
                                View photos
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Fullscreen Image Modal */}
      {selectedImage && selectedProperty && (
        <ImageModal 
          imageSrc={selectedImage} 
          onClose={closeModal}
          onNext={nextImage}
          onPrev={prevImage}
          currentIndex={currentImageIndex}
          totalImages={selectedProperty.images.length}
        />
      )}

      <Footer />
      
      {/* Scroll to Top Button - appears only when footer is visible */}
      <ScrollToTopButton />

      {/* Responsive Design */}
      <style jsx>{`
        /* Prevent horizontal overflow */
        * {
          box-sizing: border-box;
        }
        
        body {
          overflow-x: hidden;
        }
        
        /* Album page responsive styles */
        @media (max-width: 1024px) {
          div[style*="gridTemplateColumns: repeat(auto-fit, minmax(300px, 1fr))"] {
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)) !important;
            gap: 2rem !important;
            padding: 0 1rem !important;
          }
          
          div[style*="padding: 4rem 0"] {
            padding: 3rem 0 !important;
          }
        }
        
        @media (max-width: 768px) {
          div[style*="gridTemplateColumns: repeat(auto-fit, minmax(300px, 1fr))"] {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
            padding: 0 1rem !important;
            max-width: 100% !important;
            width: 100% !important;
          }
          
          div[style*="gridTemplateColumns: 2fr 1fr"] {
            grid-template-columns: 1fr !important;
            height: 300px !important;
          }
          
          div[style*="gridTemplateRows: 1fr 1fr"] {
            grid-template-rows: 1fr !important;
            height: 150px !important;
          }
          
          div[style*="padding: 4rem 0"] {
            padding: 2rem 0 !important;
          }
          
          h1[style*="fontSize: clamp(2rem, 5vw, 3rem)"] {
            font-size: clamp(1.5rem, 4vw, 2.5rem) !important;
          }
          
          div[style*="padding: 1.5rem"] {
            padding: 1rem !important;
          }
          
          h3[style*="fontSize: 1.5rem"] {
            font-size: 1.25rem !important;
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
          
          div[style*="gridTemplateColumns: 2fr 1fr"] {
            height: 250px !important;
          }
          
          div[style*="gridTemplateRows: 1fr 1fr"] {
            height: 125px !important;
          }
          
          div[style*="padding: 4rem 0"] {
            padding: 1.5rem 0 !important;
          }
          
          div[style*="padding: 1.5rem"] {
            padding: 0.75rem !important;
          }
          
          h1[style*="fontSize: clamp(2rem, 5vw, 3rem)"] {
            font-size: clamp(1.25rem, 3vw, 2rem) !important;
          }
          
          h3[style*="fontSize: 1.5rem"] {
            font-size: 1.1rem !important;
          }
          
          div[style*="padding: 1.5rem 1.5rem 1rem"] {
            padding: 1rem 1rem 0.75rem !important;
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
          
          div[style*="gridTemplateColumns: 2fr 1fr"] {
            height: 220px !important;
          }
          
          div[style*="gridTemplateRows: 1fr 1fr"] {
            height: 110px !important;
          }
          
          div[style*="padding: 1.5rem"] {
            padding: 0.5rem !important;
          }
          
          div[style*="padding: 1.5rem 1.5rem 1rem"] {
            padding: 0.75rem 0.75rem 0.5rem !important;
          }
          
          h1[style*="fontSize: clamp(2rem, 5vw, 3rem)"] {
            font-size: clamp(1rem, 2.5vw, 1.5rem) !important;
          }
          
          h3[style*="fontSize: 1.5rem"] {
            font-size: 1rem !important;
          }
          
          button[style*="fontSize: 0.8rem"] {
            font-size: 0.7rem !important;
            padding: 0.3rem 0.6rem !important;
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
          
          div[style*="gridTemplateColumns: 2fr 1fr"] {
            height: 200px !important;
          }
          
          div[style*="gridTemplateRows: 1fr 1fr"] {
            height: 100px !important;
          }
          
          div[style*="padding: 1.5rem"] {
            padding: 0.5rem !important;
          }
          
          div[style*="padding: 1.5rem 1.5rem 1rem"] {
            padding: 0.75rem 0.75rem 0.5rem !important;
          }
          
          h1[style*="fontSize: clamp(2rem, 5vw, 3rem)"] {
            font-size: clamp(0.9rem, 2.5vw, 1.25rem) !important;
          }
          
          h3[style*="fontSize: 1.5rem"] {
            font-size: 0.9rem !important;
          }
          
          button[style*="fontSize: 0.8rem"] {
            font-size: 0.65rem !important;
            padding: 0.25rem 0.5rem !important;
          }
        }
        
        /* Laptop view optimizations */
        @media (min-width: 769px) and (max-width: 1200px) {
          div[style*="gridTemplateColumns: 2fr 1fr"] {
            height: 450px !important;
          }
        }
        
        @media (min-width: 1201px) {
          div[style*="gridTemplateColumns: 2fr 1fr"] {
            height: 400px !important;
          }
        }
      `}</style>
    </main>
  )
}