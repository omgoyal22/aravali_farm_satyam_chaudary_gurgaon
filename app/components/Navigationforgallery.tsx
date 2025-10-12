'use client'

import { useState } from 'react'
import Link from 'next/link'

interface NavigationProps {
  location: 'gurgaon' | 'noida'
  setLocation: (loc: 'gurgaon' | 'noida') => void
}

const Navigationforgallery = ({ location, setLocation }: NavigationProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navItems = [
    { name: 'Blogs', href: '#blogs' },
    { name: 'Gallery', href: '/Gallery' },
    { name: 'Contact', href: '/contact' },
    { name: 'Album', href: '/Album' },
    ]

  const navLinkStyle = (): React.CSSProperties => ({
    fontSize: '0.875rem',
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    fontWeight: '500',
    color: '#333', // dark text for white background
    textDecoration: 'none',
    padding: '0.5rem 0',
    transition: 'all 0.3s ease',
  })

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: 'white', // ✅ always white
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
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
                gap: '0.75rem',
              }}
            >
              <button
                onClick={() => setLocation('gurgaon')}
                style={{
                  padding: '10px 20px',
                  borderRadius: '25px',
                  border: location === 'gurgaon' ? '2px solid #8B4513' : '2px solid #d0d0d0',
                  cursor: 'pointer',
                  background: location === 'gurgaon' ? '#8B4513' : 'rgba(255,255,255,0.9)',
                  color: location === 'gurgaon' ? 'white' : '#666',
                  fontSize: '0.9rem',
                  fontWeight: '500',
                  fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  outline: 'none',
                }}
                onMouseOver={(e) => {
                  const target = e.currentTarget;
                  if (location !== 'gurgaon') {
                    target.style.background = '#f5f5f5';
                    target.style.borderColor = '#8B4513';
                    target.style.color = '#8B4513';
                    target.style.transform = 'translateY(-1px)';
                    target.style.boxShadow = '0 4px 8px rgba(0,0,0,0.15)';
                  }
                }}
                onMouseOut={(e) => {
                  const target = e.currentTarget;
                  if (location !== 'gurgaon') {
                    target.style.background = 'rgba(255,255,255,0.9)';
                    target.style.borderColor = '#d0d0d0';
                    target.style.color = '#666';
                    target.style.transform = 'translateY(0)';
                    target.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
                  }
                }}
              >
                Gurgaon
              </button>
              <button
                onClick={() => setLocation('noida')}
                style={{
                  padding: '10px 20px',
                  borderRadius: '25px',
                  border: location === 'noida' ? '2px solid #8B4513' : '2px solid #d0d0d0',
                  cursor: 'pointer',
                  background: location === 'noida' ? '#8B4513' : 'rgba(255,255,255,0.9)',
                  color: location === 'noida' ? 'white' : '#666',
                  fontSize: '0.9rem',
                  fontWeight: '500',
                  fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  outline: 'none',
                }}
                onMouseOver={(e) => {
                  const target = e.currentTarget;
                  if (location !== 'noida') {
                    target.style.background = '#f5f5f5';
                    target.style.borderColor = '#8B4513';
                    target.style.color = '#8B4513';
                    target.style.transform = 'translateY(-1px)';
                    target.style.boxShadow = '0 4px 8px rgba(0,0,0,0.15)';
                  }
                }}
                onMouseOut={(e) => {
                  const target = e.currentTarget;
                  if (location !== 'noida') {
                    target.style.background = 'rgba(255,255,255,0.9)';
                    target.style.borderColor = '#d0d0d0';
                    target.style.color = '#666';
                    target.style.transform = 'translateY(0)';
                    target.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
                  }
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
                style={navLinkStyle()}
                onMouseOver={(e) => {
                  const target = e.target as HTMLAnchorElement
                  target.style.color = '#8B4513'
                }}
                onMouseOut={(e) => {
                  const target = e.target as HTMLAnchorElement
                  target.style.color = '#333'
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
                color: '#333',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '0.5rem',
                transition: 'color 0.3s ease',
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
                  padding: '10px 20px',
                  borderRadius: '25px',
                  border: location === 'gurgaon' ? '2px solid #8B4513' : '2px solid #d0d0d0',
                  cursor: 'pointer',
                  background: location === 'gurgaon' ? '#8B4513' : 'rgba(255,255,255,0.9)',
                  color: location === 'gurgaon' ? 'white' : '#666',
                  fontSize: '0.9rem',
                  fontWeight: '500',
                  fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  outline: 'none',
                }}
              >
                Gurgaon
              </button>
              <button
                onClick={() => setLocation('noida')}
                style={{
                  padding: '10px 20px',
                  borderRadius: '25px',
                  border: location === 'noida' ? '2px solid #8B4513' : '2px solid #d0d0d0',
                  cursor: 'pointer',
                  background: location === 'noida' ? '#8B4513' : 'rgba(255,255,255,0.9)',
                  color: location === 'noida' ? 'white' : '#666',
                  fontSize: '0.9rem',
                  fontWeight: '500',
                  fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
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

export default Navigationforgallery
