'use client'

import { useState } from 'react'
import Navigationforgallery from '@/app/components/Navigationforgallery'
import PropertyGallery from '@/app/components/PropertyGallery'
import Footer from '@/app/components/Footer'
import ScrollToTopButton from '@/app/components/ScrollToTopButton'

export default function GalleryPage() {
  const [location, setLocation] = useState<'gurgaon' | 'noida'>('gurgaon')

  return (
    <main className="bg-white">
      <Navigationforgallery location={location} setLocation={setLocation} />
      <PropertyGallery />
      <Footer />
      
      {/* Scroll to Top Button - appears only when footer is visible */}
      <ScrollToTopButton />
    </main>
  )
}
