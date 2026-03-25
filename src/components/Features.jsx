import React from 'react';
import { ShieldCheck, Zap, Truck, CreditCard } from 'lucide-react';

const Features = () => {
  const qualities = [
    {
      icon: <ShieldCheck size={40} color="var(--primary)" />,
      title: 'Premium Services',
      desc: 'Elevate your wardrobe with our meticulous dry cleaning, ensuring garments look and feel as good as new.'
    },
    {
      icon: <Zap size={40} color="var(--primary)" />,
      title: 'Quick Support',
      desc: "We're committed to providing prompt solutions to ensure your experience is smooth and worry-free."
    },
    {
      icon: <Truck size={40} color="var(--primary)" />,
      title: 'Hassle Free Delivery',
      desc: 'Enjoy seamless service with our convenient pickup and delivery options, tailored to your schedule.'
    },
    {
      icon: <CreditCard size={40} color="var(--primary)" />,
      title: 'Affordable Prices',
      desc: 'Experience exceptional care without breaking the bank - our affordable prices make laundry day stress-free.'
    }
  ];

  return (
    <section id="features" className="section-padding">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem' }}>
          {qualities.map((item, index) => (
            <div key={index} style={{ textAlign: 'center' }}>
              <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>{item.icon}</div>
              <h3 style={{ marginBottom: '1rem' }}>{item.title}</h3>
              <p style={{ color: 'var(--text-light)', fontSize: '0.95rem' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
