import React from 'react';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import logo from '../assets/logo.png';

const Footer = () => {
  const links = [
    { title: 'Important Links', items: ['About us', 'Contact us', 'Privacy Policy', 'Terms of use', 'Refund Policy'] },
    { title: 'Contact', items: ['mail@site.com', '+91 91234 56780'] },
  ];

  return (
    <footer id="footer" style={{ padding: '80px 0 40px', backgroundColor: 'white' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '4rem' }}>
          
          <div style={{ maxWidth: '300px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.5rem' }}>
              <img src={logo} alt="Logo" style={{ height: '35px' }} />
              <span style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary)' }}>LaundryFlow</span>
            </div>
            <h4 style={{ marginBottom: '1rem' }}>About us</h4>
            <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>
              Lorem Ipsum Dolor Sit Amet Consectetur. Sed At Congue. Your premium laundry partner since 2022.
            </p>
          </div>

          {links.map((group, idx) => (
            <div key={idx}>
              <h4 style={{ marginBottom: '1.5rem' }}>{group.title}</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {group.items.map((item, id) => (
                  <li key={id} style={{ color: 'var(--text-light)', fontSize: '0.9rem', cursor: 'pointer' }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 style={{ marginBottom: '1.5rem' }}>Follow Us</h4>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <Instagram size={24} style={{ cursor: 'pointer', color: 'var(--text-dark)' }} />
              <Facebook size={24} style={{ cursor: 'pointer', color: 'var(--text-dark)' }} />
              <Twitter size={24} style={{ cursor: 'pointer', color: 'var(--text-dark)' }} />
              <Youtube size={24} style={{ cursor: 'pointer', color: 'var(--text-dark)' }} />
            </div>
          </div>
        </div>
        
        <div style={{ borderTop: '1px solid #eee', paddingTop: '2rem', textAlign: 'center', color: '#999', fontSize: '0.85rem' }}>
          &copy; {new Date().getFullYear()} LaundryFlow. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
