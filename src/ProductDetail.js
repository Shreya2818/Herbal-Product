import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import products from './productsData';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    quantity: '',
    message: ''
  });

  const product = products.find(p => p.id === id);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => 
        prev === product?.images.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [product]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Order submitted successfully! We will contact you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      quantity: '',
      message: ''
    });
    setShowModal(false);
  };

  if (!product) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1e3a2e 0%, #2e7d32 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#f1f5f9'
      }}>
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 700, color: '#4caf50', marginBottom: '1rem' }}>
            Product Not Found
          </h1>
          <p style={{ fontSize: '1rem', color: '#cbd5e1', marginBottom: '2rem' }}>
            The product you're looking for doesn't exist.
          </p>
          <button 
            onClick={() => navigate('/products')}
            className="btn-modern"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="product-detail-modern">
      {/* Premium Navigation - Modern Style */}
      <nav className="nav-glass" style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        padding: '0.5rem 2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        maxWidth: '1200px',
        margin: '0 auto',
        transition: 'all 0.3s ease'
      }}>
        <div className="brand-logo" style={{
          fontSize: '1.4rem',
          fontWeight: 800,
          color: '#2e7d32',
          letterSpacing: '1px',
          textShadow: '0 0 20px rgba(76, 175, 80, 0.6)',
          transition: 'all 0.3s ease'
        }}>
          🌿 HerbAura
        </div>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          {['Home', 'Products', 'About', 'Contact'].map((item) => (
            <Link 
              key={item}
              to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} 
              style={{ 
                color: '#000000', 
                textDecoration: 'none', 
                fontWeight: 600, 
                fontSize: '0.9rem',
                transition: 'all 0.3s ease',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                position: 'relative',
                overflow: 'hidden'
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

      {/* Product Detail Section */}
      <section style={{
        padding: '2rem 1rem',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          alignItems: 'start'
        }}>
          {/* Image Section */}
          <div style={{ position: 'relative' }}>
            <motion.img
              key={currentImageIndex}
              src={product.images[currentImageIndex]}
              alt={product.name}
              style={{
                width: '100%',
                height: 'auto',
                minHeight: '250px',
                maxHeight: '400px',
                objectFit: 'cover',
                borderRadius: '12px',
                boxShadow: '0 8px 25px rgba(76, 175, 80, 0.2)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            />
            
            {/* Image Dots */}
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '0.5rem',
              marginTop: '1rem'
            }}>
              {product.images.map((_, index) => (
                <div
                  key={index}
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: index === currentImageIndex ? '#4caf50' : 'rgba(76, 175, 80, 0.3)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onClick={() => setCurrentImageIndex(index)}
                />
              ))}
            </div>
          </div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 style={{
              fontSize: '1.6rem',
              fontWeight: 700,
              color: '#000000',
              marginBottom: '0.8rem',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}>
              🌿 {product.name}
            </h1>
            
            <div style={{
              fontSize: '1.4rem',
              fontWeight: 700,
              color: '#2e7d32',
              marginBottom: '1rem'
            }}>
              💰 {product.price}
            </div>
            
            <p style={{
              fontSize: '0.95rem',
              color: '#1a1a1a',
              lineHeight: 1.5,
              marginBottom: '1.5rem',
              fontWeight: 500
            }}>
              {product.desc}
            </p>

            {/* Key Ingredients */}
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{
                fontSize: '1.1rem',
                fontWeight: 600,
                color: '#000000',
                marginBottom: '0.8rem'
              }}>
                🌱 Key Ingredients
              </h3>
              <ul style={{
                listStyle: 'none',
                padding: 0,
                color: '#1a1a1a'
              }}>
                {product.ingredients?.map((ingredient, index) => (
                  <li key={index} style={{
                    marginBottom: '0.4rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <span style={{ color: '#4caf50', fontSize: '1rem' }}>✓</span>
                    {ingredient}
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefits */}
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{
                fontSize: '1.1rem',
                fontWeight: 600,
                color: '#000000',
                marginBottom: '0.8rem'
              }}>
                ✨ Benefits
              </h3>
              <ul style={{
                listStyle: 'none',
                padding: 0,
                color: '#1a1a1a'
              }}>
                {product.benefits?.map((benefit, index) => (
                  <li key={index} style={{
                    marginBottom: '0.4rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <span style={{ color: '#4caf50', fontSize: '1rem' }}>✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => setShowModal(true)}
                className="btn-modern neon-glow"
                style={{ fontSize: '0.9rem', padding: '0.8rem 1.5rem' }}
              >
                Order Now
              </button>
              <a
                href={`https://wa.me/919512910451?text=Hi, I'm interested in ${product.name}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-modern"
                style={{
                  fontSize: '0.9rem',
                  padding: '0.8rem 1.5rem',
                  background: 'rgba(76, 175, 80, 0.1)',
                  border: '2px solid rgba(76, 175, 80, 0.3)',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                💬 WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Order Modal */}
      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '2rem'
        }}>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            style={{
              background: 'rgba(255, 255, 255, 0.98)',
              backdropFilter: 'blur(25px)',
              border: '2px solid rgba(76, 175, 80, 0.2)',
              borderRadius: '16px',
              padding: '2rem',
              maxWidth: '450px',
              width: '100%',
              boxShadow: '0 15px 40px rgba(76, 175, 80, 0.3)'
            }}
          >
            <h2 style={{
              fontSize: '1.5rem',
              fontWeight: 700,
              color: '#000000',
              textAlign: 'center',
              marginBottom: '1.5rem'
            }}>
              Order {product.name}
            </h2>
            
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '0.8rem' }}>
                <label style={{ color: '#000000', fontWeight: 600, display: 'block', marginBottom: '0.4rem', fontSize: '0.9rem' }}>
                  Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="search-modern"
                  style={{ width: '100%', fontSize: '0.9rem' }}
                />
              </div>
              
              <div style={{ marginBottom: '0.8rem' }}>
                <label style={{ color: '#000000', fontWeight: 600, display: 'block', marginBottom: '0.4rem', fontSize: '0.9rem' }}>
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="search-modern"
                  style={{ width: '100%', fontSize: '0.9rem' }}
                />
              </div>
              
              <div style={{ marginBottom: '0.8rem' }}>
                <label style={{ color: '#000000', fontWeight: 600, display: 'block', marginBottom: '0.4rem', fontSize: '0.9rem' }}>
                  Phone *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="search-modern"
                  style={{ width: '100%', fontSize: '0.9rem' }}
                />
              </div>
              
              <div style={{ marginBottom: '0.8rem' }}>
                <label style={{ color: '#000000', fontWeight: 600, display: 'block', marginBottom: '0.4rem', fontSize: '0.9rem' }}>
                  Address *
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  className="search-modern"
                  style={{ width: '100%', minHeight: '60px', resize: 'vertical', fontSize: '0.9rem' }}
                />
              </div>
              
              <div style={{ marginBottom: '0.8rem' }}>
                <label style={{ color: '#000000', fontWeight: 600, display: 'block', marginBottom: '0.4rem', fontSize: '0.9rem' }}>
                  Quantity *
                </label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleInputChange}
                  required
                  min="1"
                  className="search-modern"
                  style={{ width: '100%', fontSize: '0.9rem' }}
                />
              </div>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ color: '#000000', fontWeight: 600, display: 'block', marginBottom: '0.4rem', fontSize: '0.9rem' }}>
                  Message (Optional)
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="search-modern"
                  style={{ width: '100%', minHeight: '60px', resize: 'vertical', fontSize: '0.9rem' }}
                  placeholder="Any special requirements or notes..."
                />
              </div>
              
              <div style={{ display: 'flex', gap: '0.8rem', justifyContent: 'center' }}>
                <button
                  type="submit"
                  className="btn-modern"
                  style={{ fontSize: '0.9rem', padding: '0.8rem 1.5rem' }}
                >
                  Submit Order
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  style={{
                    fontSize: '0.9rem',
                    padding: '0.8rem 1.5rem',
                    background: 'rgba(255, 255, 255, 0.1)',
                    border: '2px solid rgba(76, 175, 80, 0.3)',
                    borderRadius: '40px',
                    color: '#000000',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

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