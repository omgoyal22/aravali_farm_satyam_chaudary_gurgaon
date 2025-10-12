'use client'

import { useState, useEffect } from 'react'

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Get the footer element
      const footer = document.querySelector('footer')
      if (!footer) return

      // Get the current scroll position and window height
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop
      const windowHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight

      // Get footer position
      const footerTop = footer.offsetTop
      const footerHeight = footer.offsetHeight

      // Show button when user reaches the footer area
      // This checks if the footer is visible in the viewport
      const footerInView = scrollTop + windowHeight >= footerTop

      setIsVisible(footerInView)
    }

    // Add scroll event listener
    window.addEventListener('scroll', handleScroll)
    
    // Check initial state
    handleScroll()

    // Cleanup
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  if (!isVisible) return null

  return (
    <a 
      href="#" 
      onClick={scrollToTop}
      style={{
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        backgroundColor: '#D4AF37',
        color: '#fff',
        padding: '1rem',
        borderRadius: '50%',
        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
        textDecoration: 'none',
        fontSize: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '50px',
        height: '50px',
        transition: 'opacity 0.3s ease-in-out, transform 0.3s ease-in-out',
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(10px)',
        zIndex: 1000
      }}
      aria-label="Scroll to top"
    >
      ↑
    </a>
  )
}

export default ScrollToTopButton