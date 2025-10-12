'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface NavigationProps {
  location: 'gurgaon' | 'noida'
  setLocation: (loc: 'gurgaon' | 'noida') => void
}


const Navigation = ({ location, setLocation }: NavigationProps) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Blogs', href: '#blogs' },
    { name: 'Gallery', href: '/Gallery' },
    { name: 'Album', href: '/Album' },
    { name: 'Contact', href: '/contact' },
  ]

  const navLinkStyle = (isScrolled: boolean): React.CSSProperties => ({
    fontSize: '0.875rem',
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    fontWeight: '500',
    color: isScrolled ? '#333' : 'white',
    textDecoration: 'none',
    padding: '0.5rem 0',
    transition: 'all 0.3s ease',
    textShadow: !isScrolled ? '1px 1px 2px rgba(0,0,0,0.5)' : 'none',
  })

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: isScrolled ? 'rgba(255, 255, 255, 0.95)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(10px)' : 'none',
        boxShadow: isScrolled ? '0 4px 6px rgba(0, 0, 0, 0.1)' : 'none',
        transition: 'all 0.3s ease',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 1rem',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '80px',
          }}
        >
          {/* Logo */}
          <div>
            <Link href="/" style={{ display: 'flex', alignItems: 'center' }}>
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  background: 'linear-gradient(135deg,white, #f0f0f0)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
                  overflow: 'hidden',
                }}
              >
                <img
                  src="/unnamed-removebg-preview.png"
                  alt="Aravali Farm Logo"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    borderRadius: '50%',
                  }}
                />
              </div>
            </Link>
          </div>

          {/* Right side - nav links + location toggle */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '2rem',
            }}
            className="hidden-mobile"
          >
            {/* Location Toggle */}
            <div
              style={{
                display: 'flex',
                gap: '0.5rem',
                background: isScrolled ? '#f5f5f5' : 'rgba(255,255,255,0.2)',
                borderRadius: '9999px',
                padding: '4px',
              }}
            >
              <button
                onClick={() => setLocation('gurgaon')}
                style={{
                  padding: '6px 12px',
                  borderRadius: '9999px',
                  border: 'none',
                  cursor: 'pointer',
                  background:
                    location === 'gurgaon'
                      ? '#2563EB'
                      : isScrolled
                      ? '#e0e0e0'
                      : 'transparent',
                  color:
                    location === 'gurgaon'
                      ? 'white'
                      : isScrolled
                      ? '#333'
                      : 'white',
                  transition: 'all 0.3s ease',
                  outline: 'none',
                }}
              >
                Gurgaon
              </button>
              <button
                onClick={() => setLocation('noida')}
                style={{
                  padding: '6px 12px',
                  borderRadius: '9999px',
                  border: 'none',
                  cursor: 'pointer',
                  background:
                    location === 'noida'
                      ? '#2563EB'
                      : isScrolled
                      ? '#e0e0e0'
                      : 'transparent',
                  color:
                    location === 'noida'
                      ? 'white'
                      : isScrolled
                      ? '#333'
                      : 'white',
                  transition: 'all 0.3s ease',
                  outline: 'none',
                }}
              >
                Noida
              </button>
            </div>

            {/* Nav Links */}
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                style={navLinkStyle(isScrolled)}
                onMouseOver={(e) => {
                  const target = e.target as HTMLAnchorElement
                  target.style.color = isScrolled ? '#8B4513' : '#D4AF37'
                }}
                onMouseOut={(e) => {
                  const target = e.target as HTMLAnchorElement
                  target.style.color = isScrolled ? '#333' : 'white'
                }}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="mobile-menu-button" style={{ display: 'none' }}>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              style={{
                color: isScrolled ? '#333' : 'white',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '0.5rem',
                transition: 'color 0.3s ease',
                outline: 'none',
              }}
            >
              <svg
                style={{ height: '24px', width: '24px' }}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              padding: '1rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
            className="mobile-menu"
          >
            {/* Location toggle inside mobile menu */}
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button
                onClick={() => setLocation('gurgaon')}
                style={{
                  padding: '6px 12px',
                  borderRadius: '9999px',
                  border: 'none',
                  cursor: 'pointer',
                  background:
                    location === 'gurgaon' ? '#2563EB' : 'rgba(0,0,0,0.05)',
                  color: location === 'gurgaon' ? 'white' : '#333',
                  outline: 'none',
                }}
              >
                Gurgaon
              </button>
              <button
                onClick={() => setLocation('noida')}
                style={{
                  padding: '6px 12px',
                  borderRadius: '9999px',
                  border: 'none',
                  cursor: 'pointer',
                  background:
                    location === 'noida' ? '#2563EB' : 'rgba(0,0,0,0.05)',
                  color: location === 'noida' ? 'white' : '#333',
                  outline: 'none',
                }}
              >
                Noida
              </button>
            </div>

            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                style={{
                  fontSize: '1rem',
                  fontFamily:
                    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
                  fontWeight: '500',
                  color: '#333',
                  textDecoration: 'none',
                  padding: '0.75rem 0',
                  borderBottom: '1px solid rgba(0,0,0,0.1)',
                }}
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navigation
