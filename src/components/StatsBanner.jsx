import React from 'react';

const StatsBanner = () => {
  const stats = [
    { value: '15+', label: 'Laundry Services' },
    { value: '240+', label: 'Happy Customers' },
    { value: '2+ Yrs', label: 'Experience' },
  ];

  return (
    <section style={{ backgroundColor: 'var(--primary)', padding: '40px 0', color: 'white' }}>
      <div className="container">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '2rem'
        }}>
          <h2 style={{ color: 'white', fontSize: '2rem', margin: 0 }}>Our Achievements</h2>
          
          <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
            {stats.map((stat, index) => (
              <div key={index} style={{ borderLeft: '2px solid rgba(255,255,255,0.3)', paddingLeft: '1.5rem' }}>
                <div style={{ fontSize: '1.75rem', fontWeight: '700' }}>{stat.value}</div>
                <div style={{ opacity: 0.8, fontSize: '0.9rem' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsBanner;
