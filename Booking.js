// Booking.js
import React, { useState } from 'react';
import './App.css';

export default function BookingForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    checkin: '',
    checkout: '',
    rooms: '1',
    amount: 500000 // default harga 1 kamar
  });

  const hargaPerKamar = 500000;

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "rooms") {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
        amount: hargaPerKamar * parseInt(value)
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleNext = () => setStep((prev) => prev + 1);
  const handlePrev = () => setStep((prev) => prev - 1);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Simulasi pembayaran: langsung kirim data booking + status paid
      const bookingRes = await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          paymentStatus: "paid" // langsung dianggap sudah bayar
        })
      });

      if (bookingRes.ok) {
        alert("Booking berhasil disimpan (Simulasi Paid)");
        console.log(await bookingRes.json());
      } else {
        alert("Gagal menyimpan booking");
      }
    } catch (err) {
      console.error("Booking Error:", err);
    }
  };

  return (
    <section className="booking-section">
      <div className="booking-container">
        <h2>Check Availability</h2>

        {/* STEP INDICATOR */}
        <div className="step-indicator">
          {[1, 2, 3].map((s, index) => (
            <div className="step" key={s}>
              <div className={`step-number ${step === s ? 'active' : ''}`}>{s}</div>
              <div className="step-label">
                {s === 1 ? 'Form' : s === 2 ? 'Review' : 'Payment'}
              </div>
              {index !== 2 && <div className="step-line" />}
            </div>
          ))}
        </div>

        {/* FORM */}
        <form className="booking-form" onSubmit={handleSubmit}>
          {step === 1 && (
            <div className="form-grid">
              <div className="form-field">
                <label>Name</label>
                <input name="name" value={formData.name} onChange={handleChange} required />
              </div>
              <div className="form-field">
                <label>Email</label>
                <input name="email" type="email" value={formData.email} onChange={handleChange} required />
              </div>
              <div className="form-field">
                <label>Phone</label>
                <input name="phone" value={formData.phone} onChange={handleChange} required />
              </div>
              <div className="form-field">
                <label>Check-in</label>
                <input type="date" name="checkin" value={formData.checkin} onChange={handleChange} required />
              </div>
              <div className="form-field">
                <label>Check-out</label>
                <input type="date" name="checkout" value={formData.checkout} onChange={handleChange} required />
              </div>
              <div className="form-field">
                <label>Room</label>
                <select name="rooms" value={formData.rooms} onChange={handleChange} required>
                  <option value="1">1 Room</option>
                  <option value="2">2 Rooms</option>
                  <option value="3">3 Rooms</option>
                </select>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="form-review">
              <p><strong>Name:</strong> {formData.name}</p>
              <p><strong>Email:</strong> {formData.email}</p>
              <p><strong>Phone:</strong> {formData.phone}</p>
              <p><strong>Check-in:</strong> {formData.checkin}</p>
              <p><strong>Check-out:</strong> {formData.checkout}</p>
              <p><strong>Rooms:</strong> {formData.rooms}</p>
              <p><strong>Total Harga:</strong> Rp {formData.amount.toLocaleString()}</p>
            </div>
          )}

          {step === 3 && (
            <div className="form-field">
              <p>Simulasi pembayaran: akan langsung disimpan sebagai <strong>Paid</strong>.</p>
            </div>
          )}

          <div className="form-buttons">
            {step > 1 && <button type="button" onClick={handlePrev}>Back</button>}
            {step < 3 && <button type="button" className="primary" onClick={handleNext}>Next</button>}
            {step === 3 && <button type="submit" className="primary">Confirm Booking</button>}
          </div>
        </form>
      </div>
    </section>
  );
}
