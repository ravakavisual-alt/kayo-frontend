import React from 'react';
import { motion } from 'framer-motion';
import Footer from './Footer';
import './App.css';

export default function GallerySection() {
  const galleryData = [
    { name: 'Deluxe Room', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80' },
    { name: 'Suite Room', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80' },
    { name: 'Executive Room', image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=800&q=80' },
    { name: 'Presidential Suite', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80' },
    { name: 'Ocean View', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80' },
    { name: 'City View', image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80' },
    { name: 'Garden Room', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80' },
    { name: 'Studio Room', image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80' },
  ];

  return (
    <>
      <section className="gallery2-section">
        {galleryData.map((room, index) => (
          <motion.div
            key={index}
            className={`gallery2-item ${
              index % 3 === 1 ? 'second' : index % 3 === 0 ? 'first' : 'third'
            }`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15, duration: 0.6, ease: 'easeOut' }}
          >
            <div
              className="room2-card"
              style={{ backgroundImage: `url(${room.image})` }}
            />
            <div className="room2-text">
              <h5>{room.name}</h5>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Footer */}
      <Footer />
    </>
  );
}
