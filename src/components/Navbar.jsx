import React, { useState, useEffect } from 'react';
import { Menu, X, User } from 'lucide-react';
import { Link } from 'react-scroll';
import logo from '../assets/logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', to: 'hero' },
    { name: 'Services', to: 'booking' },
    { name: 'About Us', to: 'features' },
    { name: 'Contact Us', to: 'footer' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass-morphism py-2' : 'bg-transparent py-4'}`} 
         style={{ transition: 'all 0.3s ease', top: 0, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
          <img src={logo} alt="Laundry Logo" style={{ height: '40px' }} />
          <span style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary)' }}>LaundryFlow</span>
        </div>

        {/* Desktop Links */}
        <div style={{ display: 'none' }} className="desktop-menu">
          <style>{`
            @media (min-width: 768px) {
              .desktop-menu { display: flex !important; gap: 2rem; align-items: center; }
            }
          `}</style>
          {navLinks.map((link) => (
            <Link 
              key={link.name}
              to={link.to}
              smooth={true}
              duration={500}
              offset={-80}
              style={{ fontWeight: '500', cursor: 'pointer', color: 'var(--text-dark)' }}
              activeStyle={{ color: 'var(--primary)' }}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* User / Mobile Menu */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <User size={18} />
            <span>John Doe</span>
          </div>

          <button 
            style={{ display: 'block' }} 
            className="mobile-btn"
            onClick={() => setIsOpen(!isOpen)}
          >
            <style>{`
              @media (min-width: 768px) {
                .mobile-btn { display: none !important; }
              }
            `}</style>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="glass-morphism" style={{ 
          position: 'absolute', top: '100%', left: 0, right: 0, 
          padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem',
          boxShadow: 'var(--shadow-lg)'
        }}>
          {navLinks.map((link) => (
            <Link 
              key={link.name}
              to={link.to}
              smooth={true}
              duration={500}
              onClick={() => setIsOpen(false)}
              style={{ fontWeight: '500', cursor: 'pointer' }}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
