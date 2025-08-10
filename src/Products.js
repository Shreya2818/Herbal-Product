import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import products from './productsData';

export default function Products() {
  const navigate = useNavigate();

  const handleCardClick = (productId) => {
    navigate(`/products/${productId}`);
  };

  return (
    <div className="products-modern">
      {/* Premium Navigation - Modern Style */}
      <nav className="nav-glass" style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        padding: '0.5rem 1rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        maxWidth: '1200px',
        margin: '0 auto',
        transition: 'all 0.3s ease',
        flexWrap: 'wrap',
        gap: '0.5rem'
      }}>
        <div className="brand-logo" style={{
          fontSize: '1.2rem',
          fontWeight: 800,
          color: '#2e7d32',
          letterSpacing: '1px',
          textShadow: '0 0 20px rgba(76, 175, 80, 0.6)',
          transition: 'all 0.3s ease',
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
          whiteSpace: 'nowrap'
        }}>
          🌿 HerbAura
        </div>
        <div style={{ 
          display: 'flex', 
          gap: '1rem', 
          alignItems: 'center',
          flexWrap: 'wrap',
          justifyContent: 'center'
        }}>
          {['Home', 'Products', 'About', 'Contact'].map((item) => (
            <Link 
              key={item}
              to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} 
              style={{ 
                color: '#000000', 
                textDecoration: 'none', 
                fontWeight: 600, 
                fontSize: '0.8rem',
                transition: 'all 0.3s ease',
                padding: '0.4rem 0.8rem',
                borderRadius: '8px',
                position: 'relative',
                overflow: 'hidden',
                whiteSpace: 'nowrap'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(76, 175, 80, 0.1)';
                e.target.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'transparent';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              {item}
            </Link>
          ))}
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #f8faf8 0%, #e8f5e8 50%, #d4edda 100%)',
        padding: '3rem 2rem',
        textAlign: 'center',
        color: '#000000',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: 800,
            marginBottom: '1rem',
            textTransform: 'uppercase',
            letterSpacing: '2px',
            color: '#000000',
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
            lineHeight: '1.2'
          }}>
            🌿 Our Premium Herbal Collection ✨
          </h1>
          <p style={{
            fontSize: '1rem',
            lineHeight: 1.6,
            opacity: 0.95,
            maxWidth: '600px',
            margin: '0 auto',
            color: '#000000',
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
            fontWeight: 500
          }}>
            Discover our carefully curated selection of premium herbal products, each crafted with nature's finest ingredients for your wellness journey.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section style={{
        padding: '3rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem'
        }}>
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              layoutId={product.id}
              onClick={() => handleCardClick(product.id)}
              className="product-card-modern"
              style={{
                padding: '2rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="product-image">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  style={{
                    width: '100%',
                    height: '200px',
                    objectFit: 'cover',
                    borderRadius: '12px',
                    marginBottom: '1.5rem',
                    boxShadow: '0 8px 25px rgba(76, 175, 80, 0.2)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                />
              </div>
              <h3 style={{
                fontSize: '1.3rem',
                fontWeight: 700,
                color: '#000000',
                marginBottom: '0.8rem',
                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
                lineHeight: '1.3'
              }}>
                {product.name}
              </h3>
              <p style={{
                fontSize: '0.9rem',
                color: '#1a1a1a',
                lineHeight: 1.6,
                marginBottom: '1rem',
                fontWeight: 500,
                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
              }}>
                {product.desc}
              </p>
              <div style={{
                fontSize: '1.3rem',
                fontWeight: 700,
                color: '#2e7d32',
                marginBottom: '1.5rem'
              }}>
                {product.price}
              </div>
              <button
                className="btn-modern"
                style={{ width: '100%', fontSize: '0.9rem' }}
              >
                View Details
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Premium Footer - Modern Style */}
      <footer className="footer-modern">
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem', position: 'relative', zIndex: 2 }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '2rem',
            marginBottom: '2rem'
          }}>
            <div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.8rem', color: 'white' }}>
                HerbAura
              </h3>
              <p style={{ color: '#ffffff', lineHeight: 1.5, opacity: 0.95, fontSize: '0.9rem' }}>
                Bringing nature's best to your skincare routine with premium herbal products.
              </p>
            </div>
            <div>
              <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.8rem', color: 'white' }}>
                Quick Links
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {['Home', 'Products', 'About', 'Contact'].map((item) => (
                  <Link 
                    key={item}
                    to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} 
                    style={{ 
                      color: '#ffffff', 
                      textDecoration: 'none', 
                      transition: 'all 0.3s ease', 
                      opacity: 0.9,
                      fontSize: '0.9rem',
                      fontWeight: 500
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.opacity = '1';
                      e.target.style.transform = 'translateX(3px)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.opacity = '0.9';
                      e.target.style.transform = 'translateX(0)';
                    }}
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.8rem', color: 'white' }}>
                Contact Info
              </h4>
              <div style={{ color: '#ffffff', lineHeight: 1.5, opacity: 0.95, fontSize: '0.9rem' }}>
                <div>shreyuvala2@gmail.com</div>
                <div>+91 9512910451</div>
                <div>Surat, Gujarat, India</div>
              </div>
            </div>
            <div>
              <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.8rem', color: 'white' }}>
                Follow Us
              </h4>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" style={{ 
                  color: '#ffffff', 
                  fontSize: '1.5rem', 
                  transition: 'all 0.3s ease', 
                  opacity: 0.9 
                }}
                onMouseEnter={(e) => {
                  e.target.style.opacity = '1';
                  e.target.style.transform = 'scale(1.1)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.opacity = '0.9';
                  e.target.style.transform = 'scale(1)';
                }}>
                  📱
                </a>
                <a href="https://wa.me/919512910451" target="_blank" rel="noopener noreferrer" style={{ 
                  color: '#ffffff', 
                  fontSize: '1.5rem', 
                  transition: 'all 0.3s ease', 
                  opacity: 0.9 
                }}
                onMouseEnter={(e) => {
                  e.target.style.opacity = '1';
                  e.target.style.transform = 'scale(1.1)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.opacity = '0.9';
                  e.target.style.transform = 'scale(1)';
                }}>
                  💬
                </a>
              </div>
            </div>
          </div>
          <div style={{ 
            borderTop: '1px solid rgba(255, 255, 255, 0.3)', 
            paddingTop: '1.5rem', 
            textAlign: 'center', 
            color: '#ffffff',
            opacity: 0.95,
            fontSize: '0.9rem'
          }}>
            © {new Date().getFullYear()} HerbAura. All rights reserved. Made with ❤️ in Surat
          </div>
        </div>
      </footer>
    </div>
  );
} 