// Gallery.js
import React from 'react';
import { motion } from 'framer-motion';
import './App.css';

export default function Gallery() {
    const rooms = [
      { name: 'Deluxe Room', image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80' },
      { name: 'Suite Room', image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80' },
      { name: 'Executive Room', image: 'https://images.unsplash.com/photo-1590490359854-dfba19688d70?auto=format&fit=crop&w=800&q=80' }
    ];
  
    return (
      <section className="gallery-section">
        {rooms.map((room, index) => (
          <motion.div
            key={room.name}
            className={`gallery-item ${index === 0 ? 'first' : index === 1 ? 'second' : 'third'}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <div
              className="room-card"
              style={{ backgroundImage: `url(${room.image})` }}
            ></div>
            <div className="room-text">
              <h5>{room.name}</h5>
            </div>
          </motion.div>
        ))}
      </section>
    );
  }