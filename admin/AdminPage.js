import React, { useState } from "react";

export default function AdminPage() {
  const [form, setForm] = useState({
    title: "",
    preview: "",
    link: ""
  });
  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("preview", form.preview);
    formData.append("link", form.link);
    if (image) {
      formData.append("image", image);
    }

    const res = await fetch("http://localhost:5000/api/articles", {
      method: "POST",
      body: formData
    });
    const data = await res.json();
    console.log(data);
    alert("Artikel berhasil ditambahkan!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Tambah Artikel</h2>
      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Judul" value={form.title} onChange={handleChange} required />
        <textarea name="preview" placeholder="Preview" value={form.preview} onChange={handleChange} required />
        <input name="link" placeholder="Link" value={form.link} onChange={handleChange} required />
        <input type="file" accept="image/*" onChange={handleImageChange} required />
        <button type="submit">Simpan</button>
      </form>
    </div>
  );
}
