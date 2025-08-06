// App.js
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import translations from './translations'; // file translations.js yang kita buat

import Header from './Header';
import HeroSection from './HeroSection';
import Content from './Content';
import Gallery from './Gallery';
import Article from './ArticleSection';
import Footer from './Footer';
import Booking from './Booking';
import GallerySection from './GallerySection';
import Facilities from './Facilities';
import ContactSection from './ContactSection';

// Admin Panel
import AdminPage from './admin/AdminPage';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState("en"); // state bahasa global

  return (
    <Router>
      {/* Header selalu tampil dan bisa ubah bahasa */}
      <Header
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        lang={lang}
        setLang={setLang}
        translations={translations}
      />

      <Routes>
        {/* Halaman utama */}
        <Route
          path="/"
          element={
            <>
              <HeroSection lang={lang} translations={translations} />
              <Content lang={lang} translations={translations} />
              <Gallery lang={lang} translations={translations} />
              <Article lang={lang} translations={translations} />
              <Footer lang={lang} translations={translations} />
            </>
          }
        />
        
        {/* Halaman Booking */}
        <Route path="/Booking" element={<Booking lang={lang} translations={translations} />} />

        {/* Halaman terpisah */}
        <Route path="/Gallery" element={<GallerySection lang={lang} translations={translations} />} />
        <Route path="/Facilities" element={<Facilities lang={lang} translations={translations} />} />
        <Route path="/Contact" element={<ContactSection lang={lang} translations={translations} />} />

        {/* Halaman Admin */}
        <Route path="/admin" element={<AdminPage lang={lang} translations={translations} />} />
      </Routes>
    </Router>
  );
}
