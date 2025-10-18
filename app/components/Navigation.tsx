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
    { name: 'Contact', href: '/contact' },
    { name: 'Album', href: '/Album' },
    
  ]

  const navLinkStyle = (isScrolled: boolean): React.CSSProperties => ({
    fontSize: '0.875rem',
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    fontWeight: '500',
    color: 'white',
    textDecoration: 'none',
    padding: '0.5rem 0',
    transition: 'all 0.3s ease',
    textShadow: !isScrolled ? '1px 1px 2px rgba(0,0,0,0.7)' : 'none',
  })

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: isScrolled ? 'rgba(139, 69, 19, 0.95)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(15px)' : 'none',
        boxShadow: isScrolled ? '0 8px 32px rgba(139, 69, 19, 0.3)' : 'none',
        borderBottom: isScrolled ? '1px solid rgba(139, 69, 19, 0.3)' : 'none',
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
              <img
                src="/unnamed-removebg-preview.png"
                alt="Aravali Farm Logo"
                style={{
                  width: '120px',
                  height: 'auto',
                  objectFit: 'contain',
                }}
              />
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
                background: 'transparent',
                borderRadius: '9999px',
                padding: '4px',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                position: 'relative',
              }}
            >
              {/* Sliding Background */}
              <div
                style={{
                  position: 'absolute',
                  top: '4px',
                  left: location === 'gurgaon' ? '4px' : 'calc(50% + 2px)',
                  width: 'calc(50% - 2px)',
                  height: 'calc(100% - 8px)',
                  background: 'white',
                  borderRadius: '9999px',
                  transition: 'left 0.3s ease',
                  zIndex: 1,
                }}
              />
              <button
                onClick={() => setLocation('gurgaon')}
                style={{
                  padding: '6px 12px',
                  borderRadius: '9999px',
                  border: 'none',
                  cursor: 'pointer',
                  background: 'transparent',
                  color:
                    location === 'gurgaon'
                      ? '#8B4513'
                      : 'white',
                  transition: 'color 0.3s ease',
                  outline: 'none',
                  fontWeight: location === 'gurgaon' ? '600' : '500',
                  position: 'relative',
                  zIndex: 2,
                }}
                onMouseOver={(e) => {
                  const target = e.target as HTMLButtonElement
                  if (location !== 'gurgaon') {
                    target.style.background = 'rgba(255, 255, 255, 0.1)'
                    target.style.color = '#F5F5F5'
                  }
                }}
                onMouseOut={(e) => {
                  const target = e.target as HTMLButtonElement
                  if (location !== 'gurgaon') {
                    target.style.background = 'transparent'
                    target.style.color = 'white'
                  }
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
                  background: 'transparent',
                  color:
                    location === 'noida'
                      ? '#8B4513'
                      : 'white',
                  transition: 'color 0.3s ease',
                  outline: 'none',
                  fontWeight: location === 'noida' ? '600' : '500',
                  position: 'relative',
                  zIndex: 2,
                }}
                onMouseOver={(e) => {
                  const target = e.target as HTMLButtonElement
                  if (location !== 'noida') {
                    target.style.background = 'rgba(255, 255, 255, 0.1)'
                    target.style.color = '#F5F5F5'
                  }
                }}
                onMouseOut={(e) => {
                  const target = e.target as HTMLButtonElement
                  if (location !== 'noida') {
                    target.style.background = 'transparent'
                    target.style.color = 'white'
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
                style={{
                  ...navLinkStyle(isScrolled),
                  padding: '0.5rem 1.5rem',
                  borderRadius: '9999px',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  background: 'transparent',
                  transition: 'all 0.3s ease',
                  display: 'inline-block',
                  textAlign: 'center',
                  minWidth: '100px'
                }}
                onMouseOver={(e) => {
                  const target = e.target as HTMLAnchorElement
                  target.style.background = 'white'
                  target.style.border = '1px solid white'
                  target.style.color = '#333'
                  target.style.transform = 'translateY(-1px)'
                }}
                onMouseOut={(e) => {
                  const target = e.target as HTMLAnchorElement
                  target.style.background = 'transparent'
                  target.style.border = '1px solid rgba(255, 255, 255, 0.3)'
                  target.style.color = 'white'
                  target.style.transform = 'translateY(0)'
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
                color: 'white',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '0.5rem',
                transition: 'all 0.3s ease',
                outline: 'none',
                borderRadius: '6px',
              }}
              onMouseOver={(e) => {
                const target = e.target as HTMLButtonElement
                target.style.background = 'rgba(255, 255, 255, 0.1)'
              }}
              onMouseOut={(e) => {
                const target = e.target as HTMLButtonElement
                target.style.background = 'none'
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
              background: 'rgba(139, 69, 19, 0.95)',
              backdropFilter: 'blur(15px)',
              boxShadow: '0 8px 32px rgba(139, 69, 19, 0.3)',
              borderBottom: '1px solid rgba(139, 69, 19, 0.3)',
              padding: '1rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
            className="mobile-menu"
          >
            {/* Location toggle inside mobile menu */}
            <div style={{ 
              display: 'flex', 
              gap: '0.5rem', 
              justifyContent: 'center',
              background: 'transparent',
              borderRadius: '9999px',
              padding: '4px',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              position: 'relative',
            }}>
              {/* Sliding Background for Mobile */}
              <div
                style={{
                  position: 'absolute',
                  top: '4px',
                  left: location === 'gurgaon' ? '4px' : 'calc(50% + 2px)',
                  width: 'calc(50% - 2px)',
                  height: 'calc(100% - 8px)',
                  background: 'white',
                  borderRadius: '9999px',
                  transition: 'left 0.3s ease',
                  zIndex: 1,
                }}
              />
              <button
                onClick={() => setLocation('gurgaon')}
                style={{
                  padding: '6px 12px',
                  borderRadius: '9999px',
                  border: 'none',
                  cursor: 'pointer',
                  background: 'transparent',
                  color: location === 'gurgaon' ? '#8B4513' : 'white',
                  outline: 'none',
                  fontWeight: location === 'gurgaon' ? '600' : '500',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  zIndex: 2,
                }}
                onMouseOver={(e) => {
                  const target = e.target as HTMLButtonElement
                  if (location !== 'gurgaon') {
                    target.style.background = 'rgba(255, 255, 255, 0.1)'
                    target.style.color = '#F5F5F5'
                  }
                }}
                onMouseOut={(e) => {
                  const target = e.target as HTMLButtonElement
                  if (location !== 'gurgaon') {
                    target.style.background = 'transparent'
                    target.style.color = 'white'
                  }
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
                  background: 'transparent',
                  color: location === 'noida' ? '#8B4513' : 'white',
                  outline: 'none',
                  fontWeight: location === 'noida' ? '600' : '500',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  zIndex: 2,
                }}
                onMouseOver={(e) => {
                  const target = e.target as HTMLButtonElement
                  if (location !== 'noida') {
                    target.style.background = 'rgba(255, 255, 255, 0.1)'
                    target.style.color = '#F5F5F5'
                  }
                }}
                onMouseOut={(e) => {
                  const target = e.target as HTMLButtonElement
                  if (location !== 'noida') {
                    target.style.background = 'transparent'
                    target.style.color = 'white'
                  }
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
                  color: 'white',
                  textDecoration: 'none',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '9999px',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  background: 'transparent',
                  transition: 'all 0.3s ease',
                  display: 'block',
                  textAlign: 'center',
                  margin: '0.5rem 0',
                  minWidth: '120px'
                }}
                onMouseOver={(e) => {
                  const target = e.target as HTMLAnchorElement
                  target.style.background = 'white'
                  target.style.border = '1px solid white'
                  target.style.color = '#333'
                  target.style.transform = 'translateY(-1px)'
                }}
                onMouseOut={(e) => {
                  const target = e.target as HTMLAnchorElement
                  target.style.background = 'transparent'
                  target.style.border = '1px solid rgba(255, 255, 255, 0.3)'
                  target.style.color = 'white'
                  target.style.transform = 'translateY(0)'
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
