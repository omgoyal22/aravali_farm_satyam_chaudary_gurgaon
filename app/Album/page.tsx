'use client'

import { useState } from 'react'
import Navigationforgallery from '@/app/components/Navigationforgallery'
import Footer from '@/app/components/Footer'
import ImageModal from '@/app/components/ImageModal'
import ScrollToTopButton from '@/app/components/ScrollToTopButton'

export default function AlbumPage() {
  const [location, setLocation] = useState<'gurgaon' | 'noida'>('gurgaon')
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // Sample images - replace with your actual images
  const images = [
    { id: 1, src: '/WaterFountain1.jpg', alt: 'Water Fountain View', category: 'Exterior' },
    { id: 2, src: '/King_Room61.jpg', alt: 'King Room Interior', category: 'Rooms' },
    { id: 3, src: '/LivingRoom31.jpg', alt: 'Living Room', category: 'Interior' },
    { id: 4, src: '/SittingArea21.jpg', alt: 'Pool Sitting Area', category: 'Recreation' },
    { id: 5, src: '/TVunit.JPG', alt: 'TV Unit', category: 'Interior' },
    { id: 6, src: '/images/birthday.jpeg', alt: 'Birthday Celebration', category: 'Events' },
    { id: 7, src: '/images/PoolLaw.jpeg', alt: 'Pool Lawn Area', category: 'Recreation' },
    // Add more images as needed
    { id: 8, src: '/WaterFountain1.jpg', alt: 'Garden View 1', category: 'Exterior' },
    { id: 9, src: '/King_Room61.jpg', alt: 'Room Setup 1', category: 'Rooms' },
    { id: 10, src: '/LivingRoom31.jpg', alt: 'Common Area 1', category: 'Interior' },
    { id: 11, src: '/SittingArea21.jpg', alt: 'Outdoor Seating 1', category: 'Recreation' },
    { id: 12, src: '/TVunit.JPG', alt: 'Entertainment Area 1', category: 'Interior' },
    { id: 13, src: '/images/birthday.jpeg', alt: 'Event Setup 1', category: 'Events' },
    { id: 14, src: '/images/PoolLaw.jpeg', alt: 'Pool Area 1', category: 'Recreation' },
    { id: 15, src: '/WaterFountain1.jpg', alt: 'Garden View 2', category: 'Exterior' },
  ]

  const openModal = (imageSrc: string) => {
    const index = images.findIndex(img => img.src === imageSrc)
    setCurrentImageIndex(index)
    setSelectedImage(imageSrc)
  }

  const closeModal = () => {
    setSelectedImage(null)
  }

  const nextImage = () => {
    const nextIndex = (currentImageIndex + 1) % images.length
    setCurrentImageIndex(nextIndex)
    setSelectedImage(images[nextIndex].src)
  }

  const prevImage = () => {
    const prevIndex = currentImageIndex === 0 ? images.length - 1 : currentImageIndex - 1
    setCurrentImageIndex(prevIndex)
    setSelectedImage(images[prevIndex].src)
  }

  return (
    <main className="bg-white">
      <Navigationforgallery location={location} setLocation={setLocation} />
      
      <div style={{
        paddingTop: '80px', // Account for fixed navigation
        minHeight: '100vh'
      }}>
        {/* Album Header */}
        <section style={{
          padding: '4rem 0 2rem',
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
              Photo Album
            </h1>
            <div style={{
              width: '8rem',
              height: '2px',
              background: 'white',
              margin: '0 auto 1rem'
            }}></div>
            <p style={{
              fontSize: '1.125rem',
              color: 'rgba(255,255,255,0.9)',
              maxWidth: '600px',
              margin: '0 auto',
              fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
              fontWeight: '400'
            }}>
              Explore our beautiful venue through these stunning photographs showcasing every corner of Aravali Farm
            </p>
          </div>
        </section>

        {/* Image Grid */}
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
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '1.5rem',
              justifyContent: 'center'
            }} className="album-grid">
              {images.map((image) => (
                <div 
                  key={image.id}
                  onClick={() => openModal(image.src)}
                  style={{
                    position: 'relative',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                    cursor: 'pointer',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    background: 'white'
                  }}
                  onMouseOver={(e) => {
                    const target = e.currentTarget as HTMLDivElement;
                    target.style.transform = 'translateY(-5px)';
                    target.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.2)';
                  }}
                  onMouseOut={(e) => {
                    const target = e.currentTarget as HTMLDivElement;
                    target.style.transform = 'translateY(0)';
                    target.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
                  }}
                >
                  <div style={{
                    aspectRatio: '4/3',
                    position: 'relative',
                    overflow: 'hidden'
                  }}>
                    <img
                      src={image.src}
                      alt={image.alt}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center',
                        transition: 'transform 0.3s ease'
                      }}
                      onMouseOver={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.transform = 'scale(1.05)';
                      }}
                      onMouseOut={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.transform = 'scale(1)';
                      }}
                    />
                    
                    {/* Image overlay */}
                    <div style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                      color: 'white',
                      padding: '1rem',
                      transform: 'translateY(100%)',
                      transition: 'transform 0.3s ease'
                    }} className="image-overlay">
                      <p style={{
                        margin: 0,
                        fontSize: '1rem',
                        fontWeight: '500'
                      }}>
                        {image.alt}
                      </p>
                      <p style={{
                        margin: '0.25rem 0 0',
                        fontSize: '0.875rem',
                        color: '#D4AF37'
                      }}>
                        {image.category}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Fullscreen Image Modal */}
      {selectedImage && (
        <ImageModal 
          imageSrc={selectedImage} 
          onClose={closeModal}
          onNext={nextImage}
          onPrev={prevImage}
          currentIndex={currentImageIndex}
          totalImages={images.length}
        />
      )}

      <Footer />
      
      {/* Scroll to Top Button - appears only when footer is visible */}
      <ScrollToTopButton />

      <style jsx>{`
        .image-overlay {
          transform: translateY(100%);
        }
        
        div:hover .image-overlay {
          transform: translateY(0);
        }
      `}</style>
    </main>
  )
}