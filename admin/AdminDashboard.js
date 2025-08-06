import React, { useState, useEffect } from "react";

export default function AdminDashboard() {
  const [articles, setArticles] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [newArticle, setNewArticle] = useState({ title: "", image: "", preview: "", link: "" });

  useEffect(() => {
    fetchArticles();
    fetchBookings();
  }, []);

  const fetchArticles = async () => {
    const res = await fetch("http://localhost:5000/api/articles");
    setArticles(await res.json());
  };

  const fetchBookings = async () => {
    const res = await fetch("http://localhost:5000/api/bookings");
    setBookings(await res.json());
  };

  const addArticle = async () => {
    await fetch("http://localhost:5000/api/articles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newArticle)
    });
    setNewArticle({ title: "", image: "", preview: "", link: "" });
    fetchArticles();
  };

  const deleteArticle = async (id) => {
    await fetch(`http://localhost:5000/api/articles/${id}`, { method: "DELETE" });
    fetchArticles();
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Admin Dashboard</h2>

      {/* Tambah artikel */}
      <div>
        <h3>Tambah Artikel</h3>
        <input placeholder="Title" value={newArticle.title} onChange={(e) => setNewArticle({ ...newArticle, title: e.target.value })} />
        <input placeholder="Image URL" value={newArticle.image} onChange={(e) => setNewArticle({ ...newArticle, image: e.target.value })} />
        <input placeholder="Preview" value={newArticle.preview} onChange={(e) => setNewArticle({ ...newArticle, preview: e.target.value })} />
        <input placeholder="Link" value={newArticle.link} onChange={(e) => setNewArticle({ ...newArticle, link: e.target.value })} />
        <button onClick={addArticle}>Tambah</button>
      </div>

      {/* List artikel */}
      <h3>Daftar Artikel</h3>
      <ul>
        {articles.map((a) => (
          <li key={a._id}>
            {a.title} <button onClick={() => deleteArticle(a._id)}>Hapus</button>
          </li>
        ))}
      </ul>

      {/* List booking */}
      <h3>Daftar Booking</h3>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Nama</th>
            <th>Checkin</th>
            <th>Checkout</th>
            <th>Rooms</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b._id}>
              <td>{b.name}</td>
              <td>{b.checkin}</td>
              <td>{b.checkout}</td>
              <td>{b.rooms}</td>
              <td>{b.paymentStatus}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
