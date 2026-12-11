import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Carousel from 'react-bootstrap/Carousel';
import { FaArrowRight, FaStar, FaQuoteLeft, FaChevronDown } from 'react-icons/fa';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import CategoryCard from '../Components/CategoryCard';
import ProductCart from '../Components/ProductCart';
import GiftCart from '../Components/GiftCart';
import Combo from '../Components/Combo';
import Features from '../Components/Features';
import {
  CATEGORIES,
  PRODUCTS,
  ARCH_GIFTS,
  OCCASIONS,
  TESTIMONIALS,
  FAQS,
} from '../data/catalog';
import '../Components/Css/Home.css';

const Home = () => {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(0);

  const bouquets = PRODUCTS.filter((p) => p.section === 'bouquet');
  const cakesAndGifts = PRODUCTS.filter((p) => p.section === 'cake' || p.section === 'gift').slice(0, 4);
  const combos = PRODUCTS.filter((p) => p.section === 'combo');

  return (
    <div className="home-page">
      <Header />

      {/* 1. Hero Slider */}
      <section className="slider-outer">
        <Carousel fade interval={4500} indicators controls>
          <Carousel.Item onClick={() => navigate('/shop?category=flowers')} className="hero-slide-item">
            <img
              src="/image/slide.webp"
              alt="Say it beautifully, say it with us — Fresh Flowers"
              className="slider-image"
            />
          </Carousel.Item>
          <Carousel.Item onClick={() => navigate('/shop?category=cakes')} className="hero-slide-item">
            <img
              src="/image/slide3.webp"
              alt="Sweeten Every Moment with Love — Cakes"
              className="slider-image"
            />
          </Carousel.Item>
        </Carousel>
      </section>

      {/* 2. Shop by Category */}
      <section className="home-section">
        <div className="flowera-container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Unboxed Surprises</span>
              <h2 className="section-title">Shop By Category</h2>
            </div>
            <Link to="/shop" className="view-all-btn">
              Explore All <FaArrowRight size={12} />
            </Link>
          </div>
          <div className="category-grid-home">
            {CATEGORIES.map((item) => (
              <CategoryCard
                key={item.id}
                id={item.id}
                text={item.text}
                subtitle={item.subtitle}
                imageUrl={item.imageUrl}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Midnight Surprise + 90 Minutes + Why Choose Us Banner Showcase */}
      <section className="home-section promo-banners-section">
        <div className="flowera-container">
          <div className="promo-top-grid">
            <Link to="/shop?delivery=midnight" className="promo-banner-card">
              <img src="/image/con1.webp" alt="Send a Midnight Surprise" />
            </Link>
            <Link to="/shop?delivery=express" className="promo-banner-card">
              <img src="/image/con2.webp" alt="In a Hurry? Delivered in 90 Minutes" />
            </Link>
          </div>
          <Link to="/about" className="promo-bottom-banner">
            <img
              src="/image/con3.webp"
              alt="Why Choose Us — Freshness Guaranteed, Delivery in 550+ Cities, 24*7 Support"
            />
          </Link>
        </div>
      </section>

      {/* 4. Best Flower Bouquets */}
      <section className="home-section blush-band">
        <div className="flowera-container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Farm Fresh Blooms</span>
              <h2 className="section-title">Best Flower Bouquets</h2>
              <p className="section-subtitle">
                Handcrafted by master florists and delivered fresh within 90 minutes.
              </p>
            </div>
            <Link to="/shop?category=flowers" className="view-all-btn">
              View All Bouquets <FaArrowRight size={12} />
            </Link>
          </div>
          <div className="products-grid-4">
            {bouquets.map((item) => (
              <ProductCart key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Flowera Signature Arch Cards */}
      <section className="home-section">
        <div className="flowera-container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Curated Collections</span>
              <h2 className="section-title">Gifts That Speak From The Heart</h2>
            </div>
            <Link to="/shop" className="view-all-btn">
              Browse Gifts <FaArrowRight size={12} />
            </Link>
          </div>
          <div className="arch-gift-grid">
            {ARCH_GIFTS.map((item) => (
              <GiftCart
                key={item.id}
                text={item.text}
                imageUrl={item.imageUrl}
                category={item.category}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Cakes & Indoor Plants */}
      <section className="home-section soft-surface-band">
        <div className="flowera-container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Freshly Baked &amp; Greens</span>
              <h2 className="section-title">Designer Cakes &amp; Thoughtful Gifts</h2>
              <p className="section-subtitle">
                100% eggless celebration cakes, indoor lucky plants, and keepsake hampers.
              </p>
            </div>
            <Link to="/shop?category=cakes" className="view-all-btn">
              View Cakes &amp; Gifts <FaArrowRight size={12} />
            </Link>
          </div>
          <div className="products-grid-4">
            {cakesAndGifts.map((item) => (
              <ProductCart key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Best Selling Combos */}
      <section className="home-section">
        <div className="flowera-container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Double The Joy</span>
              <h2 className="section-title">Best Selling Combos</h2>
              <p className="section-subtitle">
                Pair fresh bouquets with rich cakes, plush teddies, and chocolates.
              </p>
            </div>
            <Link to="/shop?category=combos" className="view-all-btn">
              View All Combos <FaArrowRight size={12} />
            </Link>
          </div>
          <div className="products-grid-4">
            {combos.map((item) => (
              <Combo key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Celebrate Every Occasion */}
      <section className="home-section blush-band">
        <div className="flowera-container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Make Memories</span>
              <h2 className="section-title">Celebrate Every Occasion</h2>
            </div>
          </div>
          <div className="occasions-grid">
            {OCCASIONS.map((occ) => (
              <Link
                key={occ.id}
                to={`/shop?category=${occ.category}`}
                className="occasion-card"
              >
                <img src={occ.imageUrl} alt={occ.title} loading="lazy" />
                <div className="occasion-overlay">
                  <span className="occasion-tag">{occ.tag}</span>
                  <h4>{occ.title}</h4>
                  <span className="occasion-cta">
                    Shop Now <FaArrowRight size={11} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Customer Reviews */}
      <section className="home-section">
        <div className="flowera-container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Loved Across India</span>
              <h2 className="section-title">What Our Customers Say</h2>
            </div>
            <span className="rating-summary-badge">
              <FaStar color="#f59e0b" /> 4.8 / 5 Average Rating (25,000+ Orders)
            </span>
          </div>
          <div className="testimonials-grid">
            {TESTIMONIALS.map((review) => (
              <div key={review.id} className="testimonial-card">
                <FaQuoteLeft className="quote-mark" />
                <div className="testimonial-stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaStar key={i} size={13} color="#f59e0b" />
                  ))}
                </div>
                <p className="testimonial-comment">“{review.comment}”</p>
                <div className="testimonial-author">
                  <strong>{review.name}</strong>
                  <span>{review.city} • {review.product}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Trust Features Strip */}
      <Features />

      {/* 11. Brand Story + FAQ Accordion */}
      <section className="home-section">
        <div className="flowera-container info-faq-grid">
          <div className="brand-story-box">
            <span className="section-eyebrow">Flowera.in Promise</span>
            <h2 className="section-title">
              Online Flower, Cake &amp; Gift Delivery Across 550+ Cities in India
            </h2>
            <p>
              Whether it’s a midnight birthday wish, an anniversary surprise, or a spontaneous “thinking
              of you” gesture, Flowera.in crafts every bouquet with morning-fresh stems and pairs them
              with gourmet eggless cakes and curated hampers.
            </p>
            <p>
              Choose from 90-minute express delivery, 3-hour standard same-day slots, or fixed-time
              midnight surprises delivered right to your loved one’s doorstep.
            </p>
            <Link to="/about" className="btn-wine">
              Discover Our Story
            </Link>
          </div>

          <div className="faq-box">
            <h3>Frequently Asked Questions</h3>
            <div className="faq-list">
              {FAQS.map((item, idx) => (
                <div
                  key={item.q}
                  className={`faq-item ${openFaq === idx ? 'open' : ''}`}
                >
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <FaChevronDown className="faq-chevron" size={13} />
                  </button>
                  {openFaq === idx && <p className="faq-answer">{item.a}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
