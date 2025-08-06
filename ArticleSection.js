import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './App.css';

export default function ArticleSection() {
  const [articles, setArticles] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const articlesPerPage = 6;

  // Ambil data dari backend
  useEffect(() => {
    fetch("http://localhost:5000/api/articles")
      .then(res => res.json())
      .then(data => {
        setArticles(data);
      })
      .catch(err => {
        console.error("Gagal mengambil data artikel:", err);
      });
  }, []);

  // Hitung pagination
  const indexOfLast = currentPage * articlesPerPage;
  const indexOfFirst = indexOfLast - articlesPerPage;
  const currentArticles = articles.slice(indexOfFirst, indexOfLast);

  const nextPage = () => {
    if (indexOfLast < articles.length) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const progress = (currentPage / Math.ceil(articles.length / articlesPerPage)) * 100;

  return (
    <section className="article-section">
      {currentArticles.map((article, index) => (
        <motion.a
          key={index}
          href={article.link || "#"}
          className="article-card"
          initial={{ opacity: 0, y: 50, rotate: -3 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1, type: 'spring' }}
        >
          <img
            src={
              article.image?.startsWith("http")
                ? article.image
                : `http://localhost:5000${article.image}`
            }
            alt={article.title}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/800x600?text=Image+Not+Available';
            }}
          />
          <h3>{article.title}</h3>
          <p>{article.preview}</p>
          <span className="discover-link">Discover More →</span>
        </motion.a>
      ))}

      <div className="article-pagination">
        <span onClick={prevPage} className={`pagination-text ${currentPage === 1 ? 'disabled' : ''}`}>Previous</span>
        <div className="progress-bar small">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>
        <span onClick={nextPage} className={`pagination-text ${indexOfLast >= articles.length ? 'disabled' : ''}`}>Next</span>
      </div>
    </section>
  );
}
