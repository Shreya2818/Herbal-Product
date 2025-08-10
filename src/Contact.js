import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    quantity: '',
    message: ''
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent successfully! We will contact you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      quantity: '',
      message: ''
    });
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      quantity: '',
      message: ''
    });
  };

  const handleWhatsAppClick = (e) => {
    e.preventDefault();
    const phoneNumber = '919512910451';
    const message = "Hi! I'm interested in your herbal products. Can you help me with more information?";
    const encodedMessage = encodeURIComponent(message);
    
    // Try different WhatsApp URL formats
    const whatsappUrls = [
      `whatsapp://send?phone=${phoneNumber}&text=${encodedMessage}`,
      `https://wa.me/${phoneNumber}?text=${encodedMessage}`,
      `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMessage}`
    ];
    
    // For mobile devices, try the deep link first
    if (/Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
      window.location.href = whatsappUrls[0];
    } else {
      // For desktop, open WhatsApp Web
      window.open(whatsappUrls[1], '_blank');
    }
  };

  return (
    <div className="contact-modern">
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

      {/* Premium Hero Section - Modern Style */}
      <section className="hero-modern" style={{
        minHeight: '35vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        color: '#000000',
        position: 'relative',
        padding: '1.5rem 2rem',
        background: 'linear-gradient(135deg, #f8faf8 0%, #e8f5e8 50%, #d4edda 100%)'
      }}>
        <div className="fade-in" style={{ 
          zIndex: 2, 
          position: 'relative',
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease'
        }}>
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: 800,
            marginBottom: '0.5rem',
            lineHeight: 1.1,
            textShadow: '0 4px 20px rgba(0,0,0,0.1)',
            textTransform: 'uppercase',
            letterSpacing: '2px',
            animation: 'pulse 3s ease-in-out infinite',
            color: '#000000',
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
          }}>
            📞 Get In Touch
          </h1>
          <p style={{
            fontSize: '1rem',
            marginBottom: '0.5rem',
            opacity: 0.95,
            maxWidth: '600px',
            margin: '0 auto 0.5rem auto',
            lineHeight: 1.6,
            color: '#000000',
            fontWeight: 500,
            animation: 'fadeInUp 1s ease 0.3s both',
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
          }}>
            Have questions or want to place an order? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
        
        {/* Enhanced Floating Elements - Modern Style */}
        <div className="floating-element" style={{
          position: 'absolute',
          top: '15%',
          left: '8%',
          fontSize: '3rem',
          opacity: 0.5,
          filter: 'drop-shadow(0 0 25px rgba(76, 175, 80, 0.7))',
          animationDelay: '0s',
          animation: 'float 6s ease-in-out infinite, glow 3s ease-in-out infinite'
        }}>📞</div>
        <div className="floating-element" style={{
          position: 'absolute',
          top: '55%',
          right: '12%',
          fontSize: '2.5rem',
          opacity: 0.5,
          animationDelay: '2s',
          filter: 'drop-shadow(0 0 20px rgba(139, 195, 74, 0.7))',
          animation: 'float 6s ease-in-out infinite, glow 3s ease-in-out infinite'
        }}>📧</div>
        <div className="floating-element" style={{
          position: 'absolute',
          bottom: '15%',
          left: '15%',
          fontSize: '2rem',
          opacity: 0.5,
          animationDelay: '4s',
          filter: 'drop-shadow(0 0 15px rgba(104, 159, 56, 0.7))',
          animation: 'float 6s ease-in-out infinite, glow 3s ease-in-out infinite'
        }}>💬</div>
      </section>

      {/* Contact Form Section - Modern Style */}
      <section style={{
        padding: '3rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto',
        marginTop: '2rem'
      }}>
        <div className="fade-in" style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease 0.9s'
        }}>
          <h2 className="section-header" style={{
            animation: 'slideInFromTop 1s ease 1.2s both',
            textAlign: 'center',
            fontSize: '2rem',
            fontWeight: 700,
            marginBottom: '2rem',
            color: '#000000',
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
          }}>📝 Send Message</h2>
          
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '2rem',
            marginTop: '2rem'
          }}>
            {/* Contact Form */}
            <div className="feature-card" style={{
              animation: 'slideInFromLeft 1s ease 1.4s both',
              maxWidth: '600px',
              width: '100%',
              background: 'rgba(255, 255, 255, 0.9)',
              borderRadius: '20px',
              padding: '2rem',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ 
                    color: '#000000', 
                    fontWeight: 600, 
                    display: 'block', 
                    marginBottom: '0.5rem', 
                    fontSize: '0.9rem',
                    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
                  }}>
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="search-modern"
                    style={{ 
                      width: '100%', 
                      fontSize: '0.9rem',
                      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
                    }}
                  />
                </div>
                
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ 
                    color: '#000000', 
                    fontWeight: 600, 
                    display: 'block', 
                    marginBottom: '0.5rem', 
                    fontSize: '0.9rem',
                    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
                  }}>
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="search-modern"
                    style={{ 
                      width: '100%', 
                      fontSize: '0.9rem',
                      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
                    }}
                  />
                </div>
                
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ 
                    color: '#000000', 
                    fontWeight: 600, 
                    display: 'block', 
                    marginBottom: '0.5rem', 
                    fontSize: '0.9rem',
                    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
                  }}>
                    Phone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="search-modern"
                    style={{ 
                      width: '100%', 
                      fontSize: '0.9rem',
                      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
                    }}
                  />
                </div>
                
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ 
                    color: '#000000', 
                    fontWeight: 600, 
                    display: 'block', 
                    marginBottom: '0.5rem', 
                    fontSize: '0.9rem',
                    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
                  }}>
                    Address *
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    className="search-modern"
                    style={{ 
                      width: '100%', 
                      minHeight: '60px', 
                      resize: 'vertical', 
                      fontSize: '0.9rem',
                      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
                    }}
                  />
                </div>
                
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ 
                    color: '#000000', 
                    fontWeight: 600, 
                    display: 'block', 
                    marginBottom: '0.5rem', 
                    fontSize: '0.9rem',
                    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
                  }}>
                    Quantity
                  </label>
                  <input
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleInputChange}
                    min="1"
                    className="search-modern"
                    style={{ 
                      width: '100%', 
                      fontSize: '0.9rem',
                      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
                    }}
                  />
                </div>
                
                <div style={{ marginBottom: '2rem' }}>
                  <label style={{ 
                    color: '#000000', 
                    fontWeight: 600, 
                    display: 'block', 
                    marginBottom: '0.5rem', 
                    fontSize: '0.9rem',
                    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
                  }}>
                    Message (Optional)
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="search-modern"
                    style={{ 
                      width: '100%', 
                      minHeight: '80px', 
                      resize: 'vertical', 
                      fontSize: '0.9rem',
                      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
                    }}
                    placeholder="Tell us about your requirements or any questions you have..."
                  />
                </div>
                
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <button
                    type="submit"
                    className="btn-modern"
                    style={{ 
                      fontSize: '0.9rem', 
                      padding: '0.8rem 1.5rem',
                      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
                    }}
                  >
                    Send Message
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    style={{
                      fontSize: '0.9rem',
                      padding: '0.8rem 1.5rem',
                      background: 'rgba(255, 255, 255, 0.1)',
                      border: '2px solid rgba(76, 175, 80, 0.3)',
                      borderRadius: '40px',
                      color: '#000000',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
                    }}
                  >
                    Reset
                  </button>
                </div>
              </form>
            </div>

            {/* Contact Info */}
            <div className="feature-card" style={{
              animation: 'slideInFromRight 1s ease 1.6s both',
              maxWidth: '600px',
              width: '100%',
              background: 'rgba(255, 255, 255, 0.9)',
              borderRadius: '20px',
              padding: '2rem',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
              <h3 style={{ 
                fontSize: '1.3rem', 
                fontWeight: 700, 
                marginBottom: '1.5rem', 
                color: '#000000',
                textAlign: 'center',
                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
              }}>
                📞 Contact Info
              </h3>
              
              <div style={{ marginBottom: '2rem' }}>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '1rem', 
                  marginBottom: '0.8rem',
                  padding: '1rem',
                  background: 'rgba(76, 175, 80, 0.1)',
                  borderRadius: '12px',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateX(5px)';
                  e.currentTarget.style.background = 'rgba(76, 175, 80, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateX(0)';
                  e.currentTarget.style.background = 'rgba(76, 175, 80, 0.1)';
                }}>
                  <span style={{ fontSize: '2rem' }}>📧</span>
                  <div>
                    <h4 style={{ 
                      fontSize: '1rem', 
                      fontWeight: 600, 
                      color: '#000000',
                      marginBottom: '0.3rem',
                      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
                    }}>
                      Email Us
                    </h4>
                    <p style={{ 
                      fontSize: '0.9rem', 
                      color: '#1a1a1a',
                      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
                    }}>
                      shreyuvala2@gmail.com
                    </p>
                  </div>
                </div>
              </div>
              
              <div style={{ marginBottom: '2rem' }}>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '1rem', 
                  marginBottom: '0.8rem',
                  padding: '1rem',
                  background: 'rgba(76, 175, 80, 0.1)',
                  borderRadius: '12px',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateX(5px)';
                  e.currentTarget.style.background = 'rgba(76, 175, 80, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateX(0)';
                  e.currentTarget.style.background = 'rgba(76, 175, 80, 0.1)';
                }}>
                  <span style={{ fontSize: '2rem' }}>📞</span>
                  <div>
                    <h4 style={{ 
                      fontSize: '1rem', 
                      fontWeight: 600, 
                      color: '#000000',
                      marginBottom: '0.3rem',
                      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
                    }}>
                      Call Us
                    </h4>
                    <p style={{ 
                      fontSize: '0.9rem', 
                      color: '#1a1a1a',
                      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
                    }}>
                      +91 9512910451
                    </p>
                  </div>
                </div>
              </div>
              
              <div style={{ marginBottom: '2rem' }}>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '1rem', 
                  marginBottom: '0.8rem',
                  padding: '1rem',
                  background: 'rgba(76, 175, 80, 0.1)',
                  borderRadius: '12px',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateX(5px)';
                  e.currentTarget.style.background = 'rgba(76, 175, 80, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateX(0)';
                  e.currentTarget.style.background = 'rgba(76, 175, 80, 0.1)';
                }}>
                  <span style={{ fontSize: '2rem' }}>📍</span>
                  <div>
                    <h4 style={{ 
                      fontSize: '1rem', 
                      fontWeight: 600, 
                      color: '#000000',
                      marginBottom: '0.3rem',
                      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
                    }}>
                      Visit Us
                    </h4>
                    <p style={{ 
                      fontSize: '0.9rem', 
                      color: '#1a1a1a',
                      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
                    }}>
                      Surat, Gujarat, India
                    </p>
                  </div>
                </div>
              </div>
              
              <div>
                                 <a 
                   href="#"
                   onClick={handleWhatsAppClick}
                  style={{ 
                    display: 'flex',
                    alignItems: 'center', 
                    gap: '1rem', 
                    marginBottom: '0.8rem',
                    padding: '1rem',
                    background: 'linear-gradient(135deg, rgba(76, 175, 80, 0.15) 0%, rgba(76, 175, 80, 0.1) 100%)',
                    borderRadius: '12px',
                    transition: 'all 0.3s ease',
                    textDecoration: 'none',
                    color: 'inherit',
                    border: '1px solid rgba(76, 175, 80, 0.2)',
                    boxShadow: '0 2px 8px rgba(76, 175, 80, 0.1)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateX(5px) scale(1.02)';
                    e.currentTarget.style.background = 'linear-gradient(135deg, rgba(76, 175, 80, 0.2) 0%, rgba(76, 175, 80, 0.15) 100%)';
                    e.currentTarget.style.boxShadow = '0 4px 16px rgba(76, 175, 80, 0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateX(0) scale(1)';
                    e.currentTarget.style.background = 'linear-gradient(135deg, rgba(76, 175, 80, 0.15) 0%, rgba(76, 175, 80, 0.1) 100%)';
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(76, 175, 80, 0.1)';
                  }}
                >
                  <span style={{ fontSize: '2rem', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }}>💬</span>
                  <div>
                                         <h4 style={{ 
                       fontSize: '1rem', 
                       fontWeight: 600, 
                       color: '#000000',
                       marginBottom: '0.3rem',
                       fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
                     }}>
                       WhatsApp Chat
                     </h4>
                     <p style={{ 
                       fontSize: '0.9rem', 
                       color: '#1a1a1a',
                       fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
                     }}>
                       💬 Click here to chat now
                     </p>
                  </div>
                </a>
              </div>
            </div>
          </div>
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
                                 <a href="#" onClick={handleWhatsAppClick}
                    style={{ 
                      color: '#ffffff', 
                      fontSize: '1.5rem', 
                      transition: 'all 0.3s ease', 
                      opacity: 0.9,
                      filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))'
                    }}
                onMouseEnter={(e) => {
                  e.target.style.opacity = '1';
                  e.target.style.transform = 'scale(1.2)';
                  e.target.style.filter = 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))';
                }}
                onMouseLeave={(e) => {
                  e.target.style.opacity = '0.9';
                  e.target.style.transform = 'scale(1)';
                  e.target.style.filter = 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))';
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