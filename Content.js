// Content.js
import React from 'react';
import './App.css';

export default function Content() {
  return (
    <section className="content-section" style={{ backgroundColor: 'white', color: 'black', minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center', padding: '4rem 2rem' }}>
      {/* Left Side - Text */}
      <div>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Out of the - ordinary</h2>
        <p style={{ color: '#333', marginBottom: '1rem', lineHeight: '1.6' }}>
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.
        </p>
        <p style={{ color: '#333', lineHeight: '1.6' }}>
          Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
        </p>
      </div>

      {/* Right Side - Image */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
          alt="Hotel"
          style={{ width: '100%', maxWidth: '500px',  objectFit: 'cover' }}
        />
      </div>
    </section>
  );
}
