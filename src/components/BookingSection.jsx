import React, { useState } from 'react';
import { PlusCircle, MinusCircle, ShoppingCart, Send } from 'lucide-react';
import emailjs from '@emailjs/browser';

const services = [
  { id: 1, name: 'Dry Cleaning', price: 200, icon: '👕' },
  { id: 2, name: 'Wash & Fold', price: 100, icon: '🧺' },
  { id: 3, name: 'Ironing', price: 30, icon: '💨' },
  { id: 4, name: 'Stain Removal', price: 500, icon: '✨' },
  { id: 5, name: 'Leather & Suede', price: 999, icon: '🧥' },
  { id: 6, name: 'Wedding Dress', price: 2800, icon: '💃' },
];

const BookingSection = () => {
  const [cart, setCart] = useState([]);
  const [formData, setFormData] = useState({ fullName: '', email: '', phone: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const addToCart = (service) => {
    setCart([...cart, service]);
  };

  const removeFromCart = (serviceId) => {
    const index = cart.findLastIndex(item => item.id === serviceId);
    if (index !== -1) {
      const newCart = [...cart];
      newCart.splice(index, 1);
      setCart(newCart);
    }
  };

  const getServiceCount = (id) => cart.filter(item => item.id === id).length;

  const totalAmount = cart.reduce((sum, item) => sum + item.price, 0);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert('Please add at least one item to your cart.');
      return;
    }

    setIsSubmitting(true);

    // Mock EmailJS parameters
    const templateParams = {
      user_name: formData.fullName,
      user_email: formData.email,
      user_phone: formData.phone,
      order_details: cart.map(item => `${item.name} (₹${item.price})`).join(', '),
      total_amount: `₹${totalAmount}`,
    };

    // NOTE: In a real scenario, the user would provide their own Service ID, Template ID, and Public Key.
    // I'll show the call but commented out or with placeholders to avoid errors if keys aren't set.
    
    /*
    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams, 'YOUR_PUBLIC_KEY')
      .then((result) => {
          console.log(result.text);
          setShowSuccess(true);
          setCart([]);
          setFormData({ fullName: '', email: '', phone: '' });
      }, (error) => {
          console.log(error.text);
          alert('Failed to send email. Please try again.');
      })
      .finally(() => setIsSubmitting(false));
    */

    // Simulating success for demonstration
    setTimeout(() => {
      setShowSuccess(true);
      setCart([]);
      setFormData({ fullName: '', email: '', phone: '' });
      setIsSubmitting(false);
      // Auto-hide success message after 5 seconds
      setTimeout(() => setShowSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="booking" className="section-padding" style={{ backgroundColor: 'var(--bg-slate)' }}>
      <div className="container">
        <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.5rem' }}>Our <span className="text-gradient">Services</span></h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'start' }}>
          
          {/* Left Column: Services List */}
          <div className="glass-morphism" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
            <h3 style={{ marginBottom: '1rem' }}>Available Services</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', marginBottom: '1.5rem' }}>
              Select the services you need by clicking "Add Item".
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {services.map((service) => (
                <div key={service.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontSize: '1.5rem' }}>{service.icon}</span>
                    <div>
                      <div style={{ fontWeight: '600' }}>{service.name}</div>
                      <div style={{ color: 'var(--primary)', fontWeight: '500' }}>₹{service.price.toFixed(2)}</div>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button 
                      onClick={() => removeFromCart(service.id)}
                      disabled={getServiceCount(service.id) === 0}
                      style={{ color: getServiceCount(service.id) === 0 ? '#ccc' : '#ef4444' }}
                    >
                      <MinusCircle size={20} />
                    </button>
                    <span style={{ minWidth: '20px', textAlign: 'center', fontWeight: 'bold' }}>{getServiceCount(service.id)}</span>
                    <button onClick={() => addToCart(service)} style={{ color: 'var(--success)' }}>
                      <PlusCircle size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div style={{ marginTop: '2rem', color: 'var(--primary)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShoppingCart size={16} />
              Add items to the cart above.
            </div>
          </div>

          {/* Right Column: Cart & Booking Form */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* Added Items List */}
            <div className="glass-morphism" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
              <h3 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Added Items</h3>
              
              <div style={{ minHeight: '150px' }}>
                {cart.length === 0 ? (
                  <div style={{ textAlign: 'center', color: '#999', marginTop: '2rem' }}>No items added yet.</div>
                ) : (
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid #eee', fontSize: '0.8rem', color: '#777' }}>
                        <th style={{ textAlign: 'left', paddingBottom: '0.5rem' }}>S.No</th>
                        <th style={{ textAlign: 'left', paddingBottom: '0.5rem' }}>Service</th>
                        <th style={{ textAlign: 'right', paddingBottom: '0.5rem' }}>Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cart.map((item, idx) => (
                        <tr key={idx} style={{ borderBottom: '1px solid #f9f9f9' }}>
                          <td style={{ padding: '0.75rem 0' }}>{idx + 1}</td>
                          <td style={{ padding: '0.75rem 0' }}>{item.name}</td>
                          <td style={{ padding: '0.75rem 0', textAlign: 'right' }}>₹{item.price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
              
              <div style={{ 
                marginTop: '1.5rem', 
                paddingTop: '1rem', 
                borderTop: '2px solid var(--primary)', 
                display: 'flex', 
                justifyContent: 'space-between',
                fontWeight: '700',
                fontSize: '1.2rem'
              }}>
                <span>Total Amount</span>
                <span>₹{totalAmount.toFixed(2)}</span>
              </div>
            </div>

            {/* Booking Form */}
            <div className="glass-morphism" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
              <h3 style={{ marginBottom: '1.5rem' }}>Book Now</h3>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.4rem', fontWeight: '500' }}>Full Name</label>
                  <input 
                    type="text" 
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="John Doe" 
                    required
                    style={{ 
                      width: '100%', padding: '10px', borderRadius: 'var(--radius)', 
                      border: '1px solid #ddd', outline: 'none'
                    }} 
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.4rem', fontWeight: '500' }}>Email ID</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="mailid@gmail.com" 
                      required
                      style={{ 
                        width: '100%', padding: '10px', borderRadius: 'var(--radius)', 
                        border: '1px solid #ddd', outline: 'none'
                      }} 
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.4rem', fontWeight: '500' }}>Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="0000000000" 
                      required
                      style={{ 
                        width: '100%', padding: '10px', borderRadius: 'var(--radius)', 
                        border: '1px solid #ddd', outline: 'none'
                      }} 
                    />
                  </div>
                </div>
                
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="btn-primary" 
                  style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}
                >
                  {isSubmitting ? 'Processing...' : (
                    <>
                      <Send size={18} />
                      Book Now
                    </>
                  )}
                </button>

                {showSuccess && (
                  <div style={{ 
                    marginTop: '1rem', 
                    padding: '1rem', 
                    backgroundColor: '#dcfce7', 
                    color: '#166534', 
                    borderRadius: 'var(--radius)',
                    textAlign: 'center',
                    fontWeight: '500'
                  }}>
                    Thank you For Booking the Service. We will get back to you soon!
                  </div>
                )}
              </form>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
