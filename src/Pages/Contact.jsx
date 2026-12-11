import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock, FaCheckCircle } from 'react-icons/fa';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import { useStore } from '../context/useStore';
import '../Components/Css/Contact.css';

const Contact = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { showToast } = useStore();

  const topic = searchParams.get('topic') || 'support';
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Your message has been sent to Flowera Support!');
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="contact-page">
      <Header />

      <section className="page-hero-banner">
        <div className="flowera-container">
          <span className="section-eyebrow">24×7 Care Team</span>
          <h1>Contact Flowera.in</h1>
          <p>
            Need help with an order, corporate gifting, or becoming a florist partner? We’re here
            round the clock.
          </p>
        </div>
      </section>

      <section className="contact-section">
        <div className="flowera-container contact-grid">
          <div className="contact-info-panel">
            <h3>Get in Touch</h3>
            <p>
              Reach our customer delight desk for instant order updates, custom bouquet requests, or
              business tie-ups across 550+ Indian cities.
            </p>

            <div className="contact-detail-cards">
              <div className="contact-detail-item">
                <FaPhoneAlt className="c-icon" />
                <div>
                  <h5>Customer Care</h5>
                  <span>+91 7828981660</span>
                </div>
              </div>
              <div className="contact-detail-item">
                <FaEnvelope className="c-icon" />
                <div>
                  <h5>Email Support</h5>
                  <span>care@flowera.in</span>
                </div>
              </div>
              <div className="contact-detail-item">
                <FaClock className="c-icon" />
                <div>
                  <h5>Working Hours</h5>
                  <span>24×7 Customer Support &amp; Midnight Dispatch</span>
                </div>
              </div>
              <div className="contact-detail-item">
                <FaMapMarkerAlt className="c-icon" />
                <div>
                  <h5>Service Network</h5>
                  <span>Pan-India Delivery in 550+ Cities</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-panel">
            <div className="topic-tabs">
              {[
                { id: 'support', label: 'Customer Support' },
                { id: 'vendor', label: 'Become a Vendor' },
                { id: 'corporate', label: 'Corporate Tie-ups' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={topic === t.id ? 'active' : ''}
                  onClick={() => {
                    setSearchParams(t.id === 'support' ? {} : { topic: t.id });
                    setSubmitted(false);
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {submitted ? (
              <div className="contact-success-box">
                <FaCheckCircle size={46} color="#1f7a4c" />
                <h4>Thank You for Reaching Out!</h4>
                <p>
                  Our{' '}
                  {topic === 'vendor'
                    ? 'partner onboarding'
                    : topic === 'corporate'
                      ? 'corporate gifting'
                      : 'support'}{' '}
                  team will get back to you within 30 minutes.
                </p>
                <button
                  type="button"
                  className="btn-wine"
                  onClick={() => setSubmitted(false)}
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row-2">
                  <div className="form-field">
                    <label>Your Name</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>
                </div>
                <div className="form-field">
                  <label>Email Address</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    required
                  />
                </div>
                <div className="form-field">
                  <label>Message / Order Details</label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={
                      topic === 'vendor'
                        ? 'Tell us about your florist/bakery store and city...'
                        : topic === 'corporate'
                          ? 'Share your company name, quantity, and gifting occasion...'
                          : 'How can we help make your celebration special?'
                    }
                    required
                  />
                </div>
                <button type="submit" className="btn-wine">
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
