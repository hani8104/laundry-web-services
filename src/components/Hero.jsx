import React from 'react';
import { Calendar } from 'lucide-react';
import { Link } from 'react-scroll';
import heroImg from '../assets/hero-image.png';

const Hero = () => {
  return (
    <section id="hero" className="section-padding" style={{ minHeight: '90vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ flex: '1 1 500px', paddingRight: '2rem' }}>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>
            Revitalize Your <span className="text-gradient">Clothes</span> with Expert Laundry Services!
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-light)', marginBottom: '2rem', maxWidth: '500px' }}>
            From premium dry cleaning to swift wash and fold, we deliver care and convenience. 
            Schedule a pickup and rediscover the freshness of your clothes today!
          </p>
          <Link to="booking" smooth={true} duration={500} offset={-80} className="btn-primary">
            <Calendar size={20} />
            Book a service today!
          </Link>
        </div>
        
        <div style={{ flex: '1 1 500px', display: 'flex', justifyContent: 'center' }}>
          <div style={{ position: 'relative' }}>
            <img 
              src={heroImg} 
              alt="Laundry Service" 
              style={{ 
                maxWidth: '100%', 
                height: 'auto', 
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-lg)'
              }} 
            />
            {/* Subtle decorative element */}
            <div style={{ 
              position: 'absolute', 
              bottom: '-20px', 
              right: '-20px', 
              width: '100px', 
              height: '100px', 
              backgroundColor: 'var(--primary)',
              borderRadius: '50%',
              zIndex: -1,
              opacity: 0.1
            }}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
