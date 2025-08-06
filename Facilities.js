import React from 'react';
import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section
      className="hero-section"
      style={{ backgroundImage:  `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('https://images.unsplash.com/photo-1570214476695-19bd467e6f7a')`, 
      backgroundSize: 'cover', 
      backgroundPosition: 'center', 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', textAlign: 'center', padding: '0 1rem' }}
    >
      <div>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ fontSize: '3rem', color: 'white', fontWeight: 'bold' }}>Unique. Authentic. Pioneering.</motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }} style={{ color: '#ccc', fontSize: '1.2rem' }}>Scroll to Discover</motion.p>
      </div>
    </section>
  );
}

