'use client'

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: '#1a1a1a',
      color: '#fff',
      padding: '4rem 2rem',
      fontFamily: 'sans-serif',
      textAlign: 'center'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        marginBottom: '3rem'
      }}>
        {/* Left Section */}
        <div style={{
          flex: '1 1 300px',
          marginBottom: '1.5rem'
        }}>
          <h3 style={{
            fontSize: '2rem',
            fontWeight: '700',
            color: '#D4AF37',
            marginBottom: '1rem'
          }}>Aravali Farm</h3>
          <p style={{
            fontSize: '1rem',
            lineHeight: '1.5',
            color: '#fff',
            marginBottom: '1.5rem'
          }}>
            Aravali Farm – Luxury Farmhouse Getaway in Gurgaon
          </p>
          <p style={{
            fontSize: '1rem',
            color: '#D4AF37',
            marginBottom: '1rem'
          }}>
            🎂 Celebrate Birthdays | 🎶 Party with Pool + DJ | 🍹 Chill with Friends | 🏢 Corporate Events | 🏖️ Staycations
          </p>
          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center'
          }}>
            <a href="#" style={{
              fontSize: '1.5rem',
              color: '#fff',
              textDecoration: 'none'
            }}>
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#" style={{
              fontSize: '1.5rem',
              color: '#fff',
              textDecoration: 'none'
            }}>
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#" style={{
              fontSize: '1.5rem',
              color: '#fff',
              textDecoration: 'none'
            }}>
              <i className="fab fa-youtube"></i>
            </a>
          </div>
        </div>

        {/* Right Section */}
        <div style={{
          flex: '1 1 300px',
          marginBottom: '1.5rem'
        }}>
          <h4 style={{
            fontSize: '1.5rem',
            fontWeight: '600',
            color: '#D4AF37',
            marginBottom: '1.5rem'
          }}>Quick Links</h4>
          <ul style={{
            listStyle: 'none',
            padding: '0',
            fontSize: '1rem',
            color: '#fff'
          }}>
            <li><a href="#" style={{
              textDecoration: 'none',
              color: '#fff',
              display: 'block',
              padding: '0.5rem 0'
            }}>Home</a></li>
            <li><a href="#" style={{
              textDecoration: 'none',
              color: '#fff',
              display: 'block',
              padding: '0.5rem 0'
            }}>Gallery</a></li>
            <li><a href="https://wa.me/917903962473?text=Hi! I would like to book a stay at Aravali Farm. Please provide me with more details." target="_blank" rel="noopener noreferrer" style={{
              textDecoration: 'none',
              color: '#fff',
              display: 'block',
              padding: '0.5rem 0',
              transition: 'color 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.color = '#25D366'
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.color = '#fff'
            }}>📱 Book Now</a></li>
            <li><a href="#" style={{
              textDecoration: 'none',
              color: '#fff',
              display: 'block',
              padding: '0.5rem 0'
            }}>Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div style={{
          flex: '1 1 300px',
          marginBottom: '1.5rem'
        }}>
          <h4 style={{
            fontSize: '1.5rem',
            fontWeight: '600',
            color: '#D4AF37',
            marginBottom: '1.5rem'
          }}>Contact Info</h4>
          <p style={{
            fontSize: '1rem',
            color: '#fff',
            marginBottom: '1rem'
          }}>
            <strong>Phone: </strong>+91 7903962473 | +91 9211255393
          </p>
          <p style={{
            fontSize: '1rem',
            color: '#fff',
            marginBottom: '1rem'
          }}>
            <strong>Email: </strong>aravalifarm@gmail.com
          </p>
          <p style={{
            fontSize: '1rem',
            color: '#fff',
            marginBottom: '1rem'
          }}>
            <strong>Address: </strong>Aravali Farm Plot no - 7A, Para, Pachgaon, Gurugram, Haryana 122105
          </p>
          <a href="https://wa.me/917903962473" style={{
            textDecoration: 'none',
            color: '#25D366',
            fontSize: '1rem',
            fontWeight: '600'
          }}>WhatsApp Us</a>
        </div>
      </div>

      {/* Footer Bottom */}
      <div style={{
        borderTop: '1px solid #444',
        padding: '1rem 0',
        fontSize: '0.875rem',
        color: '#999'
      }}>
        <p>© 2025 Aravali Farm | All rights reserved | Choudhary's Family</p>
      </div>

    </footer>
  )
}

export default Footer;
