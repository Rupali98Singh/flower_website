import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaShieldAlt,
} from 'react-icons/fa';
import { useStore } from '../context/useStore';
import './Css/Footer.css';

const Footer = () => {
  const { showToast } = useStore();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    showToast('Subscribed to Flowera exclusive offers!');
    setEmail('');
  };

  return (
    <footer className="flowera-footer">
      {/* Newsletter strip */}
      <div className="footer-newsletter-bar">
        <div className="flowera-container footer-newsletter-inner">
          <div>
            <h3>Get Exclusive Floral Deals &amp; Celebration Offers</h3>
            <p>Subscribe for 10% off your first bouquet, cake, or surprise combo.</p>
          </div>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
            />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="flowera-container footer-grid">
        <div className="footer-brand-col">
          <img src="/image/logo.webp" alt="Flowera.in" className="footer-logo" />
          <p className="footer-desc">
            Flowera.in is India’s trusted online florist, bakery, and gifting platform delivering
            handcrafted bouquets, freshly baked cakes, and curated combos across 550+ cities with
            90-minute express and midnight delivery.
          </p>
          <div className="footer-socials">
            <a href="#facebook" onClick={(e) => e.preventDefault()} aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="#instagram" onClick={(e) => e.preventDefault()} aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="#twitter" onClick={(e) => e.preventDefault()} aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href="#youtube" onClick={(e) => e.preventDefault()} aria-label="YouTube">
              <FaYoutube />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Shop Categories</h4>
          <ul>
            <li><Link to="/shop?category=flowers">Fresh Flowers</Link></li>
            <li><Link to="/shop?category=cakes">Designer Cakes</Link></li>
            <li><Link to="/shop?category=combos">Flower &amp; Cake Combos</Link></li>
            <li><Link to="/shop?category=chocolates">Luxury Chocolates</Link></li>
            <li><Link to="/shop?category=gifts">Gift Hampers</Link></li>
            <li><Link to="/shop?category=plants">Indoor Plants</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Information</h4>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/gallery">Celebration Gallery</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/contact?topic=vendor">Become a Vendor</Link></li>
            <li><Link to="/contact?topic=corporate">Corporate Tie-ups</Link></li>
            <li><Link to="/shop">All Cities (550+)</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Policies &amp; Support</h4>
          <ul>
            <li><Link to="/about">Privacy Policy</Link></li>
            <li><Link to="/about">Refund &amp; Cancellation</Link></li>
            <li><Link to="/about">Terms &amp; Conditions</Link></li>
          </ul>
          <div className="footer-contact-list">
            <p><FaPhoneAlt size={12} /> +91 7828981660</p>
            <p><FaEnvelope size={12} /> care@flowera.in</p>
            <p><FaMapMarkerAlt size={12} /> Pan-India Delivery (550+ Cities)</p>
          </div>
        </div>
      </div>

      {/* Bottom copyright & payment strip */}
      <div className="footer-bottom-bar">
        <div className="flowera-container footer-bottom-inner">
          <p>© {new Date().getFullYear()} Flowera.in — Unboxed Surprise. All Rights Reserved.</p>
          <div className="payment-badges">
            <span className="secure-pill">
              <FaShieldAlt /> 100% Secure Payments
            </span>
            <span>UPI</span>
            <span>Visa</span>
            <span>Mastercard</span>
            <span>NetBanking</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
