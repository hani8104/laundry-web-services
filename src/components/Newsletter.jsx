import React from 'react';

const Newsletter = () => {
  return (
    <section style={{ padding: '60px 0' }}>
      <div className="container">
        <div className="btn-primary" style={{ 
          width: '100%', 
          padding: '4rem 2rem', 
          borderRadius: 'var(--radius-lg)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '2rem',
          boxShadow: 'none'
        }}>
          <h2 style={{ color: 'white', fontSize: '2.5rem', textAlign: 'center', margin: 0 }}>
            Subscribe to our newsletter.
          </h2>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', width: '100%', maxWidth: '700px' }}>
            <input 
              type="text" 
              placeholder="Full name" 
              style={{ 
                flex: 1, minWidth: '200px', padding: '12px 20px', borderRadius: 'var(--radius)', 
                border: 'none', outline: 'none', backgroundColor: 'rgba(255,255,255,0.2)',
                color: 'white', fontWeight: '500'
              }} 
            />
            <style>{`
              input::placeholder { color: rgba(255,255,255,0.7); }
            `}</style>
            <input 
              type="email" 
              placeholder="Email" 
              style={{ 
                flex: 1, minWidth: '200px', padding: '12px 20px', borderRadius: 'var(--radius)', 
                border: 'none', outline: 'none', backgroundColor: 'rgba(255,255,255,0.2)',
                color: 'white', fontWeight: '500'
              }} 
            />
            <button style={{ 
              backgroundColor: 'white', color: 'var(--primary)', padding: '12px 30px', 
              borderRadius: 'var(--radius)', fontWeight: '700'
            }}>
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
