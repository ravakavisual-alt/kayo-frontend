// Footer.js
import React from 'react';
import './App.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="stay-in-touch">
        <h2>STAY IN TOUCH</h2>
        <form className="contact-form">
          <input type="text" placeholder="Enter Name" required />
          <input type="text" placeholder="Enter Last Name" required />
          <input type="email" placeholder="Enter Email" required />
          <button type="submit">SUBMIT</button>
        </form>
      </div>
      <div className="footer-bottom">
        <p>We are proud to be part of a number of select and exclusive collections and memberships that share our values of outstanding service, exceptional guest experiences and generous hospitality.</p>
        <div className="logos">
          <img src="https://upload.wikimedia.org/wikipedia/en/4/4b/Red_Carnation_Hotels_logo.png" alt="Red Carnation" />
          <img src="https://www.virtuoso.com/-/media/Images/Virtuoso/Images/Logos/logo-dark.svg" alt="Virtuoso" />
          <img src="https://iglta.org/images/logo.svg" alt="IGLTA" />
          <img src="https://www.signaturetravelnetwork.com/logos/signaturelogo.png" alt="Signature" />
        </div>
        <div className="footer-info">
          <h1>KAYO HOMESTAY</h1>
          <div className="social-icons">
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-facebook"></i></a>
          </div>
        </div>
        <ul className="footer-links">
          <li><a href="#">Manage Cookies</a></li>
          <li><a href="#">Contact us</a></li>
          <li><a href="#">Brochure</a></li>
          <li><a href="#">Legal</a></li>
          <li><a href="#">Media</a></li>
        </ul>
      </div>
    </footer>
  );
}
