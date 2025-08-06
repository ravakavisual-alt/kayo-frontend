// Header.js
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import './App.css';

const navVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      ease: 'easeOut',
      duration: 0.4,
    },
  }),
  exit: {
    opacity: 0,
    y: 20,
    transition: {
      ease: 'easeIn',
      duration: 0.2,
    },
  },
};

// Terjemahan
const translations = {
  en: {
    home: "Home",
    gallery: "Gallery",
    facilities: "Facilities",
    booking: "Booking",
    contact: "Contact",
    bookNow: "Book Now",
    menu: "MENU",
    close: "CLOSE"
  },
  id: {
    home: "Beranda",
    gallery: "Galeri",
    facilities: "Fasilitas",
    booking: "Pemesanan",
    contact: "Kontak",
    bookNow: "Pesan Sekarang",
    menu: "MENU",
    close: "TUTUP"
  }
};

export default function Header({ menuOpen, setMenuOpen }) {
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState("en"); // bahasa aktif

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: translations[lang].home, to: '/' },
    { label: translations[lang].gallery, to: '/gallery' },
    { label: translations[lang].facilities, to: '/Facilities' },
    { label: translations[lang].booking, to: '/booking' },
    { label: translations[lang].contact, to: '/contact' },
  ];

  return (
    <header className={`header ${scrolled && !menuOpen ? 'scrolled' : ''}`}>
      <Link to="/" className="logo">Kayo Homestay</Link>

      <div className="header-actions">
        <Link to="/booking" className="book-now">
          {translations[lang].bookNow}
        </Link>
        <select
          className="language-select"
          value={lang}
          onChange={(e) => setLang(e.target.value)}
        >
          <option value="en">EN</option>
          <option value="id">ID</option>
        </select>
        <button
          className={`menu-button ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ position: 'relative', zIndex: 4000, color: menuOpen ? 'white' : '' }}
        >
          <div className="menu-icon">
            <span></span>
            <span></span>
          </div>
          <span className="menu-text" style={{ color: menuOpen ? 'white' : '' }}>
            {menuOpen ? translations[lang].close : translations[lang].menu}
          </span>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="menu"
            className="fullscreen-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            <nav>
              {navItems.map((item, i) => (
                <motion.div
                  key={item.to}
                  custom={i}
                  variants={navVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  <Link
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className="nav-link"
                    style={{
                      color: 'white',
                      fontSize: '1.5rem',
                      textDecoration: 'none',
                      cursor: 'pointer',
                      display: 'inline-block',
                      padding: '10px 0',
                    }}
                    onMouseEnter={(e) => e.target.style.color = '#FFD700'}
                    onMouseLeave={(e) => e.target.style.color = 'white'}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
