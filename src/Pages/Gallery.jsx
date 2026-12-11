import { useState } from 'react';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/useStore';
import '../Components/Css/Gallery.css';

const Gallery = () => {
  const [filter, setFilter] = useState('all');
  const { setQuickViewProduct } = useStore();

  const items =
    filter === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === filter);

  return (
    <div className="gallery-page">
      <Header />

      <section className="page-hero-banner">
        <div className="flowera-container">
          <span className="section-eyebrow">Floral Artistry</span>
          <h1>Flowera Celebration Gallery</h1>
          <p>
            A closer look at our handcrafted bouquets, signature gift boxes, and celebration cakes.
          </p>
        </div>
      </section>

      <section className="gallery-section">
        <div className="flowera-container">
          <div className="gallery-tabs">
            {[
              { id: 'all', label: 'All Creations' },
              { id: 'flowers', label: 'Bouquets' },
              { id: 'cakes', label: 'Designer Cakes' },
              { id: 'combos', label: 'Gift Combos' },
              { id: 'gifts', label: 'Hampers' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={filter === tab.id ? 'active' : ''}
                onClick={() => setFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {items.map((item) => (
              <div
                key={item.id}
                className="gallery-tile"
                onClick={() => setQuickViewProduct(item)}
              >
                <img src={item.imageUrl} alt={item.title} loading="lazy" />
                <div className="gallery-tile-overlay">
                  <span>{item.occasion}</span>
                  <h4>{item.title}</h4>
                  <strong>₹{item.price} • Click to Quick View</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Gallery;
