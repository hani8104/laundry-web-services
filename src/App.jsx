import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsBanner from './components/StatsBanner';
import BookingSection from './components/BookingSection';
import Features from './components/Features';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <main>
        <Hero />
        <StatsBanner />
        <BookingSection />
        <Features />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

export default App;
