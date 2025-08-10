import React, { useRef, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import products from './productsData';

export default function Home() {
  const [search, setSearch] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const productRefs = useRef(products.map(() => React.createRef()));
  const navigate = useNavigate();

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    // Scroll effect for navigation
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    // Animation trigger
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    window.addEventListener('scroll', handleScroll);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  const filteredProducts = search
    ? products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    : [];

  const handleSelect = (id, idx) => {
    setSearch('');
    setShowDropdown(false);
    setSelectedProduct(products.find(p => p.id === id));
  };

  const handleShowAll = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="home-modern">
      {/* Premium Navigation - Modern Style */}
      <nav className={`nav-glass ${isScrolled ? 'scrolled' : ''}`} style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        padding: isScrolled ? '0.5rem 1rem' : '0.8rem 1rem',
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
          fontSize: isScrolled ? '1.2rem' : '1.4rem',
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
          {['Home', 'Products', 'About', 'Contact'].map((item, index) => (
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

      {/* Premium Hero Section - Modern Style with Black Text */}
      <section className="hero-modern" style={{
        minHeight: '50vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        color: '#000000',
        position: 'relative',
        padding: '2rem 2rem',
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
            fontSize: '2.2rem',
            fontWeight: 800,
            marginBottom: '0.8rem',
            lineHeight: 1.1,
            textShadow: '0 4px 20px rgba(0,0,0,0.1)',
            textTransform: 'uppercase',
            letterSpacing: '2px',
            animation: 'pulse 3s ease-in-out infinite',
            color: '#000000',
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
          }}>
            🌿 Natural Beauty
            <br />
            <span style={{
              background: 'linear-gradient(135deg, #4caf50 0%, #66bb6a 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: '0 0 30px rgba(76, 175, 80, 0.8)',
              animation: 'glow 2s ease-in-out infinite',
              color: '#000000'
            }}>
              Reimagined ✨
            </span>
          </h1>
          <p style={{
            fontSize: '0.9rem',
            marginBottom: '1.5rem',
            opacity: 0.95,
            maxWidth: '500px',
            margin: '0 auto 1.5rem auto',
            lineHeight: 1.6,
            color: '#000000',
            fontWeight: 500,
            animation: 'fadeInUp 1s ease 0.3s both',
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
          }}>
            Discover our premium herbal products crafted with nature's finest ingredients. 
            Experience the perfect blend of tradition and modern skincare.
          </p>
          <div style={{ 
            display: 'flex', 
            gap: '0.8rem', 
            justifyContent: 'center', 
            flexWrap: 'wrap',
            animation: 'fadeInUp 1s ease 0.6s both'
          }}>
            <Link to="/products">
              <button className="btn-modern neon-glow" style={{ 
                fontSize: '0.8rem', 
                padding: '0.8rem 2rem',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                fontWeight: 700,
                animation: 'bounce 2s ease-in-out infinite'
              }}>
                Shop Now
              </button>
            </Link>
            <button className="btn-modern" style={{ 
              fontSize: '0.8rem', 
              padding: '0.8rem 2rem',
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(15px)',
              border: '2px solid rgba(76, 175, 80, 0.3)',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              fontWeight: 700,
              color: '#000000',
              animation: 'bounce 2s ease-in-out infinite 0.5s'
            }}>
              Learn More
            </button>
          </div>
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
        <div className="floating-element" style={{
          position: 'absolute',
          top: '30%',
          right: '25%',
          fontSize: '2rem',
          opacity: 0.4,
          animationDelay: '6s',
          filter: 'drop-shadow(0 0 12px rgba(76, 175, 80, 0.6))',
          animation: 'float 6s ease-in-out infinite, glow 3s ease-in-out infinite'
        }}>🍃</div>
      </section>

      {/* Premium Search Section - Modern Style */}
      <section style={{
        padding: '2rem 2rem',
        maxWidth: '600px',
        margin: '0 auto',
        textAlign: 'center',
        marginBottom: '3rem'
      }}>
        <div className="fade-in" style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease 0.9s'
        }}>
          <h2 style={{
            fontSize: '1.6rem',
            fontWeight: 700,
            marginBottom: '0.8rem',
            color: '#000000',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            position: 'relative',
            animation: 'slideInFromLeft 1s ease 1.2s both',
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
            lineHeight: '1.3'
          }}>
            🔍 Find Your Perfect Product
            <div style={{
              position: 'absolute',
              bottom: '-6px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '50px',
              height: '3px',
              background: 'linear-gradient(135deg, #4caf50 0%, #66bb6a 100%)',
              borderRadius: '2px',
              animation: 'expandWidth 1s ease 1.4s both'
            }}></div>
          </h2>
          <p style={{
            fontSize: '0.9rem',
            color: '#1a1a1a',
            marginBottom: '1.5rem',
            fontWeight: 600,
            animation: 'slideInFromRight 1s ease 1.5s both',
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
            lineHeight: '1.5'
          }}>
            Search through our collection of premium herbal products
          </p>
                     <div style={{ 
             position: 'relative', 
             maxWidth: '450px', 
             margin: '0 auto',
             zIndex: 10,
             animation: 'fadeInUp 1s ease 1.8s both'
           }}>
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={e => { setSearch(e.target.value); setShowDropdown(true); }}
              onFocus={() => setShowDropdown(true)}
              onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
              className="search-modern"
              style={{ width: '100%', fontSize: '0.9rem' }}
            />
                         {showDropdown && filteredProducts.length > 0 && (
               <div style={{
                 position: 'absolute',
                 top: '110%',
                 left: 0,
                 right: 0,
                 background: 'rgba(255, 255, 255, 0.99)',
                 backdropFilter: 'blur(25px)',
                 border: '2px solid rgba(76, 175, 80, 0.2)',
                 borderRadius: '12px',
                 boxShadow: '0 15px 40px rgba(76, 175, 80, 0.2)',
                 zIndex: 1000,
                 overflow: 'hidden',
                 maxHeight: '200px',
                 overflowY: 'auto',
                 animation: 'slideDown 0.3s ease'
               }}>
                {filteredProducts.map((p, idx) => (
                  <div
                    key={p.id}
                    onMouseDown={() => handleSelect(p.id, products.findIndex(prod => prod.id === p.id))}
                    style={{
                      padding: '0.8rem 1.2rem',
                      cursor: 'pointer',
                      color: '#000000',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      borderBottom: idx !== filteredProducts.length - 1 ? '1px solid rgba(76, 175, 80, 0.15)' : 'none',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem'
                    }}
                    onMouseOver={e => {
                      e.currentTarget.style.background = 'rgba(76, 175, 80, 0.1)';
                      e.currentTarget.style.transform = 'translateX(3px)';
                    }}
                    onMouseOut={e => {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.transform = 'translateX(0)';
                    }}
                  >
                    <span style={{ fontSize: '1rem' }}>🌿</span>
                    {p.name}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

             {/* Premium Featured Products - Modern Style */}
       <section style={{
         padding: '3rem 2rem',
         maxWidth: '1200px',
         margin: '0 auto',
         marginTop: '2rem',
         background: 'rgba(255, 255, 255, 0.3)',
         borderRadius: '20px',
         backdropFilter: 'blur(10px)',
         border: '1px solid rgba(76, 175, 80, 0.1)',
         position: 'relative',
         zIndex: 5
       }}>
        <div className="fade-in" style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease 2.1s'
        }}>
          <h2 className="section-header" style={{
            animation: 'slideInFromTop 1s ease 2.3s both'
          }}>🌟 Featured Products</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.5rem',
            marginTop: '1.5rem'
          }}>
            {selectedProduct ? (
              <>
                <div className="product-card-modern" style={{ 
                  padding: '2rem',
                  animation: 'slideInFromBottom 1s ease 2.5s both'
                }}>
                  <div className="product-image">
                    <img
                      src={selectedProduct.images[0]}
                      alt={selectedProduct.name}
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
                    marginBottom: '0.8rem',
                    color: '#000000'
                  }}>
                    {selectedProduct.name}
                  </h3>
                  <p style={{ 
                    color: '#1a1a1a', 
                    marginBottom: '1rem',
                    lineHeight: 1.5,
                    fontWeight: 500,
                    fontSize: '0.9rem'
                  }}>
                    {selectedProduct.desc}
                  </p>
                  <div style={{ 
                    fontSize: '1.3rem', 
                    fontWeight: 700, 
                    color: '#2e7d32',
                    marginBottom: '1.5rem'
                  }}>
                    {selectedProduct.price}
                  </div>
                  <button
                    onClick={() => navigate(`/products/${selectedProduct.id}`)}
                    className="btn-modern"
                    style={{ width: '100%', fontSize: '0.9rem' }}
                  >
                    View Details
                  </button>
                </div>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  animation: 'slideInFromBottom 1s ease 2.7s both'
                }}>
                  <button
                    onClick={handleShowAll}
                    className="btn-modern"
                    style={{ fontSize: '0.9rem', padding: '1rem 2rem' }}
                  >
                    Show All Products
                  </button>
                </div>
              </>
            ) : (
              products.map((product, idx) => (
                <div
                  key={product.id}
                  className="product-card-modern fade-in"
                  style={{ 
                    padding: '2rem',
                    animation: `slideInFromBottom 1s ease ${2.5 + (idx * 0.2)}s both`
                  }}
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
                    marginBottom: '0.8rem',
                    color: '#000000'
                  }}>
                    {product.name}
                  </h3>
                  <p style={{ 
                    color: '#1a1a1a', 
                    marginBottom: '1rem',
                    lineHeight: 1.5,
                    fontWeight: 500,
                    fontSize: '0.9rem'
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
                    onClick={() => navigate(`/products/${product.id}`)}
                    className="btn-modern"
                    style={{ width: '100%', fontSize: '0.9rem' }}
                  >
                    View Details
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Premium Features Section - Modern Style */}
      <section style={{
        padding: '2rem 2rem',
        background: 'rgba(255, 255, 255, 0.6)',
        backdropFilter: 'blur(25px)',
        margin: '1.5rem 0'
      }}>
        <div className="fade-in" style={{ 
          maxWidth: '1200px', 
          margin: '0 auto',
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease 3.5s'
        }}>
          <h2 className="section-header" style={{
            animation: 'slideInFromTop 1s ease 3.7s both'
          }}>💚 Why Choose HerbAura?</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.5rem',
            marginTop: '1.5rem'
          }}>
            <div className="feature-card" style={{
              animation: 'slideInFromLeft 1s ease 3.9s both'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem', filter: 'drop-shadow(0 0 20px rgba(76, 175, 80, 0.7))' }}>🌱</div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.8rem', color: '#000000' }}>
                100% Natural
              </h3>
              <p style={{ color: '#1a1a1a', lineHeight: 1.5, fontWeight: 500, fontSize: '0.9rem' }}>
                Pure herbal ingredients, no harmful chemicals or artificial additives
              </p>
            </div>
            <div className="feature-card" style={{
              animation: 'slideInFromBottom 1s ease 4.1s both'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem', filter: 'drop-shadow(0 0 20px rgba(139, 195, 74, 0.7))' }}>👐</div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.8rem', color: '#000000' }}>
                Handcrafted
              </h3>
              <p style={{ color: '#1a1a1a', lineHeight: 1.5, fontWeight: 500, fontSize: '0.9rem' }}>
                Each product is carefully crafted in small batches with love and attention
              </p>
            </div>
            <div className="feature-card" style={{
              animation: 'slideInFromRight 1s ease 4.3s both'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem', filter: 'drop-shadow(0 0 20px rgba(104, 159, 56, 0.7))' }}>🌏</div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.8rem', color: '#000000' }}>
                Eco-Friendly
              </h3>
              <p style={{ color: '#1a1a1a', lineHeight: 1.5, fontWeight: 500, fontSize: '0.9rem' }}>
                Sustainable packaging and earth-friendly practices
              </p>
            </div>
            <div className="feature-card" style={{
              animation: 'slideInFromTop 1s ease 4.5s both'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem', filter: 'drop-shadow(0 0 20px rgba(76, 175, 80, 0.7))' }}>⭐</div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.8rem', color: '#000000' }}>
                Premium Quality
              </h3>
              <p style={{ color: '#1a1a1a', lineHeight: 1.5, fontWeight: 500, fontSize: '0.9rem' }}>
                Rigorously tested and proven effective by thousands of customers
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