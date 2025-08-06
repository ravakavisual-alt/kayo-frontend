import React from 'react';
import './App.css'; // atau pisahkan ke file CSS khusus jika diperlukan

export default function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <h2>Hubungi Kami</h2>
        <p>Silakan hubungi kami untuk pemesanan, pertanyaan, atau informasi lainnya.</p>

        <div className="contact-info">
          <div className="contact-item">
            <strong>📞 Telepon / WhatsApp:</strong>
            <a href="tel:+6281234567890">+62 812-3456-7890</a>
          </div>
          <div className="contact-item">
            <strong>📧 Email:</strong>
            <a href="mailto:info@homestaybromo.com">info@homestaybromo.com</a>
          </div>
          <div className="contact-item">
            <strong>📸 Instagram:</strong>
            <a href="https://instagram.com/homestaybromo" target="_blank" rel="noopener noreferrer">
              @homestaybromo
            </a>
          </div>
          <div className="contact-item">
            <strong>📘 Facebook:</strong>
            <a href="https://facebook.com/homestaybromo" target="_blank" rel="noopener noreferrer">
              facebook.com/homestaybromo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
