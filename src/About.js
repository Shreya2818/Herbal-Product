import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function About() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="about-modern">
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
             🌿 About HerbAura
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
             Discover our journey in bringing nature's finest herbal products to your doorstep.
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
        }}>🌿</div>
        <div className="floating-element" style={{
          position: 'absolute',
          top: '55%',
          right: '12%',
          fontSize: '2.5rem',
          opacity: 0.5,
          animationDelay: '2s',
          filter: 'drop-shadow(0 0 20px rgba(139, 195, 74, 0.7))',
          animation: 'float 6s ease-in-out infinite, glow 3s ease-in-out infinite'
        }}>🌸</div>
        <div className="floating-element" style={{
          position: 'absolute',
          bottom: '15%',
          left: '15%',
          fontSize: '2rem',
          opacity: 0.5,
          animationDelay: '4s',
          filter: 'drop-shadow(0 0 15px rgba(104, 159, 56, 0.7))',
          animation: 'float 6s ease-in-out infinite, glow 3s ease-in-out infinite'
        }}>🌱</div>
      </section>

      {/* Mission Section - Modern Style */}
      <section style={{
        padding: '3rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto',
        background: 'rgba(255, 255, 255, 0.3)',
        borderRadius: '20px',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(76, 175, 80, 0.1)',
        marginTop: '2rem'
      }}>
        <div className="fade-in" style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease 0.9s'
        }}>
          <h2 className="section-header" style={{
            animation: 'slideInFromTop 1s ease 1.2s both'
          }}>🎯 Our Mission</h2>
          <p style={{
            fontSize: '1.1rem',
            color: '#1a1a1a',
            lineHeight: 1.6,
            textAlign: 'center',
            maxWidth: '800px',
            margin: '0 auto',
            fontWeight: 500,
            animation: 'slideInFromBottom 1s ease 1.4s both',
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
          }}>
            To provide premium herbal products that enhance your natural beauty and wellness, 
            crafted with the finest ingredients nature has to offer.
          </p>
        </div>
      </section>

      {/* Story Section - Modern Style */}
      <section style={{
        padding: '3rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto',
        marginTop: '2rem'
      }}>
        <div className="fade-in" style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease 1.8s'
        }}>
          <h2 className="section-header" style={{
            animation: 'slideInFromTop 1s ease 2.0s both'
          }}>📖 Our Story</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            marginTop: '2rem'
          }}>
            <div className="feature-card" style={{
              animation: 'slideInFromLeft 1s ease 2.2s both'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem', filter: 'drop-shadow(0 0 20px rgba(76, 175, 80, 0.7))' }}>🌱</div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '1rem', color: '#000000' }}>
                Founded with Passion
              </h3>
              <p style={{ color: '#1a1a1a', lineHeight: 1.6, fontWeight: 500, fontSize: '0.95rem' }}>
                Founded with a passion for natural beauty, HerbAura combines traditional herbal wisdom 
                with modern skincare science to create products that truly work.
              </p>
            </div>
            <div className="feature-card" style={{
              animation: 'slideInFromRight 1s ease 2.4s both'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem', filter: 'drop-shadow(0 0 20px rgba(139, 195, 74, 0.7))' }}>💎</div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '1rem', color: '#000000' }}>
                Our Values
              </h3>
              <p style={{ color: '#1a1a1a', lineHeight: 1.6, fontWeight: 500, fontSize: '0.95rem' }}>
                Quality, authenticity, and sustainability are at the heart of everything we do. 
                We believe in the power of nature to heal and beautify.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section - Modern Style */}
      <section style={{
        padding: '3rem 2rem',
        background: 'rgba(255, 255, 255, 0.6)',
        backdropFilter: 'blur(25px)',
        margin: '2rem 0'
      }}>
        <div className="fade-in" style={{ 
          maxWidth: '1200px', 
          margin: '0 auto',
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease 2.8s'
        }}>
          <h2 className="section-header" style={{
            animation: 'slideInFromTop 1s ease 3.0s both'
          }}>💚 Why Choose HerbAura?</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.5rem',
            marginTop: '2rem'
          }}>
            <div className="feature-card" style={{
              animation: 'slideInFromLeft 1s ease 3.2s both'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem', filter: 'drop-shadow(0 0 20px rgba(76, 175, 80, 0.7))' }}>🌱</div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.8rem', color: '#000000' }}>
                100% Natural
              </h3>
              <p style={{ color: '#1a1a1a', lineHeight: 1.6, fontWeight: 500, fontSize: '0.9rem' }}>
                Pure herbal ingredients, no harmful chemicals or artificial additives
              </p>
            </div>
            <div className="feature-card" style={{
              animation: 'slideInFromBottom 1s ease 3.4s both'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem', filter: 'drop-shadow(0 0 20px rgba(139, 195, 74, 0.7))' }}>👐</div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.8rem', color: '#000000' }}>
                Handcrafted
              </h3>
              <p style={{ color: '#1a1a1a', lineHeight: 1.6, fontWeight: 500, fontSize: '0.9rem' }}>
                Each product is carefully crafted in small batches with love and attention
              </p>
            </div>
            <div className="feature-card" style={{
              animation: 'slideInFromRight 1s ease 3.6s both'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem', filter: 'drop-shadow(0 0 20px rgba(104, 159, 56, 0.7))' }}>🌏</div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.8rem', color: '#000000' }}>
                Eco-Friendly
              </h3>
              <p style={{ color: '#1a1a1a', lineHeight: 1.6, fontWeight: 500, fontSize: '0.9rem' }}>
                Sustainable packaging and earth-friendly practices
              </p>
            </div>
            <div className="feature-card" style={{
              animation: 'slideInFromTop 1s ease 3.8s both'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem', filter: 'drop-shadow(0 0 20px rgba(76, 175, 80, 0.7))' }}>⭐</div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.8rem', color: '#000000' }}>
                Premium Quality
              </h3>
              <p style={{ color: '#1a1a1a', lineHeight: 1.6, fontWeight: 500, fontSize: '0.9rem' }}>
                Rigorously tested and proven effective by thousands of customers
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section - Modern Style */}
      <section style={{
        padding: '3rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto',
        background: 'rgba(255, 255, 255, 0.3)',
        borderRadius: '20px',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(76, 175, 80, 0.1)',
        marginTop: '2rem'
      }}>
        <div className="fade-in" style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease 4.2s'
        }}>
          <h2 className="section-header" style={{
            animation: 'slideInFromTop 1s ease 4.4s both'
          }}>📞 Get In Touch</h2>
          <p style={{
            fontSize: '1rem',
            color: '#1a1a1a',
            textAlign: 'center',
            marginBottom: '2rem',
            fontWeight: 500,
            animation: 'slideInFromBottom 1s ease 4.6s both',
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
          }}>
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.5rem',
            marginTop: '1.5rem'
          }}>
            <div className="feature-card" style={{
              animation: 'slideInFromLeft 1s ease 4.8s both'
            }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem', filter: 'drop-shadow(0 0 20px rgba(76, 175, 80, 0.7))' }}>📧</div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.8rem', color: '#000000' }}>
                Email Us
              </h3>
              <p style={{ color: '#1a1a1a', lineHeight: 1.6, fontWeight: 500, fontSize: '0.9rem' }}>
                shreyuvala2@gmail.com
              </p>
            </div>
            <div className="feature-card" style={{
              animation: 'slideInFromBottom 1s ease 5.0s both'
            }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem', filter: 'drop-shadow(0 0 20px rgba(139, 195, 74, 0.7))' }}>📞</div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.8rem', color: '#000000' }}>
                Call Us
              </h3>
              <p style={{ color: '#1a1a1a', lineHeight: 1.6, fontWeight: 500, fontSize: '0.9rem' }}>
                +91 9512910451
              </p>
            </div>
            <div className="feature-card" style={{
              animation: 'slideInFromRight 1s ease 5.2s both'
            }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem', filter: 'drop-shadow(0 0 20px rgba(104, 159, 56, 0.7))' }}>📍</div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.8rem', color: '#000000' }}>
                Visit Us
              </h3>
              <p style={{ color: '#1a1a1a', lineHeight: 1.6, fontWeight: 500, fontSize: '0.9rem' }}>
                Surat, Gujarat, India
              </p>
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