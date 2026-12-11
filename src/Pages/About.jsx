import { Link } from 'react-router-dom';
import { FaLeaf, FaBirthdayCake, FaShippingFast, FaSmileBeam } from 'react-icons/fa';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import Features from '../Components/Features';
import '../Components/Css/About.css';

const About = () => {
  const stats = [
    { number: '550+', label: 'Cities Across India' },
    { number: '90 Min', label: 'Express Bouquet Delivery' },
    { number: '25,000+', label: 'Happy Surprises Delivered' },
    { number: '4.8★', label: 'Customer Satisfaction' },
  ];

  return (
    <div className="about-page">
      <Header />

      <section className="page-hero-banner">
        <div className="flowera-container">
          <span className="section-eyebrow">Unboxed Surprise</span>
          <h1>About Flowera.in</h1>
          <p>
            Crafting unforgettable floral moments, artisanal eggless cakes, and heartfelt gift hampers
            across India.
          </p>
        </div>
      </section>

      <section className="about-story-section">
        <div className="flowera-container about-grid">
          <div className="about-image-frame">
            <img src="/image/f1.webp" alt="Flowera Signature Gift Box" />
          </div>
          <div className="about-text-col">
            <span className="section-eyebrow">Our Journey</span>
            <h2>Delivering Emotions, One Bouquet at a Time</h2>
            <p>
              Flowera.in started with a simple mission: to make every birthday, anniversary, and
              milestone feel deeply personal — even from miles away. Today, our network of master
              florists and partner bakeries serves over 550 cities across India.
            </p>
            <p>
              From morning-harvested red roses and exotic orchids to freshly baked Belgian truffle
              cakes and curated gift combos, every order is hand-packed with love and delivered in
              signature Flowera keepsake boxes.
            </p>
            <div className="about-cta-row">
              <Link to="/shop" className="btn-wine">
                Explore Our Catalog
              </Link>
              <Link to="/contact" className="view-all-btn">
                Partner With Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="about-stats-band">
        <div className="flowera-container stats-grid">
          {stats.map((s) => (
            <div key={s.label} className="stat-card">
              <strong>{s.number}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="about-pillars-section">
        <div className="flowera-container">
          <div className="pillars-grid">
            <div className="pillar-card">
              <FaLeaf className="pillar-icon" />
              <h4>Farm-Fresh Blooms</h4>
              <p>Sourced directly from partner farms daily so your bouquets stay vibrant longer.</p>
            </div>
            <div className="pillar-card">
              <FaBirthdayCake className="pillar-icon" />
              <h4>Baked Fresh to Order</h4>
              <p>100% eggless cake options baked fresh just hours before dispatch.</p>
            </div>
            <div className="pillar-card">
              <FaShippingFast className="pillar-icon" />
              <h4>90-Min &amp; Midnight Slots</h4>
              <p>Flexible delivery windows engineered for spontaneous and 12 AM surprises.</p>
            </div>
            <div className="pillar-card">
              <FaSmileBeam className="pillar-icon" />
              <h4>24×7 Gift Concierge</h4>
              <p>Dedicated support to track orders and customize notes anytime you need.</p>
            </div>
          </div>
        </div>
      </section>

      <Features />
      <Footer />
    </div>
  );
};

export default About;
