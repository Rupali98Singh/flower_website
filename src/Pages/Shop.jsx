import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FaFilter, FaUndo } from 'react-icons/fa';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import ProductCart from '../Components/ProductCart';
import { PRODUCTS, CATEGORIES } from '../data/catalog';
import { useStore } from '../context/useStore';
import '../Components/Css/Shop.css';

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { searchQuery, setSearchQuery, wishlist, selectedCity } = useStore();

  const selectedCategory = searchParams.get('category') || 'all';
  const onlyWishlist = searchParams.get('wishlist') === 'true';

  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('popular');

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (onlyWishlist) {
      list = list.filter((p) => wishlist.includes(p.id));
    }

    if (selectedCategory !== 'all' && !onlyWishlist) {
      if (selectedCategory === 'chocolates') {
        list = list.filter(
          (p) =>
            p.category === 'combos' ||
            p.title.toLowerCase().includes('chocolate') ||
            p.title.toLowerCase().includes('ferrero') ||
            p.title.toLowerCase().includes('cadbury')
        );
      } else {
        list = list.filter((p) => p.category === selectedCategory);
      }
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.occasion.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (priceRange === 'under1000') {
      list = list.filter((p) => p.price < 1000);
    } else if (priceRange === '1000to1999') {
      list = list.filter((p) => p.price >= 1000 && p.price <= 1999);
    } else if (priceRange === '2000plus') {
      list = list.filter((p) => p.price >= 2000);
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    } else {
      list.sort((a, b) => b.reviews - a.reviews);
    }

    return list;
  }, [selectedCategory, searchQuery, priceRange, sortBy, onlyWishlist, wishlist]);

  const handleCategoryClick = (cat) => {
    if (cat === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const handleReset = () => {
    setPriceRange('all');
    setSortBy('popular');
    setSearchQuery('');
    setSearchParams({});
  };

  return (
    <div className="shop-page">
      <Header />

      <section className="page-hero-banner">
        <div className="flowera-container">
          <span className="section-eyebrow">Delivering to {selectedCity}</span>
          <h1>Fresh Flowers, Cakes &amp; Gift Combos</h1>
          <p>
            Same-day 90-minute express and midnight delivery on handcrafted bouquets and gourmet cakes.
          </p>
        </div>
      </section>

      <section className="shop-content-section">
        <div className="flowera-container">
          {/* Category Pills & Toolbar */}
          <div className="shop-toolbar">
            <div className="category-filter-pills">
              <button
                type="button"
                className={selectedCategory === 'all' && !onlyWishlist ? 'active' : ''}
                onClick={() => handleCategoryClick('all')}
              >
                All Products
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={selectedCategory === cat.id && !onlyWishlist ? 'active' : ''}
                  onClick={() => handleCategoryClick(cat.id)}
                >
                  {cat.text}
                </button>
              ))}
              <button
                type="button"
                className={onlyWishlist ? 'active' : ''}
                onClick={() => setSearchParams({ wishlist: 'true' })}
              >
                Wishlist ({wishlist.length})
              </button>
            </div>

            <div className="shop-controls-right">
              <div className="filter-select-wrap">
                <FaFilter size={12} />
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  aria-label="Filter by price"
                >
                  <option value="all">All Prices</option>
                  <option value="under1000">Under ₹1,000</option>
                  <option value="1000to1999">₹1,000 – ₹1,999</option>
                  <option value="2000plus">₹2,000 &amp; Above</option>
                </select>
              </div>

              <select
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
              >
                <option value="popular">Sort: Bestselling</option>
                <option value="rating">Sort: Highest Rated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="shop-results-bar">
            <span>
              Showing <strong>{filteredProducts.length}</strong> curated gifts
              {searchQuery ? ` for “${searchQuery}”` : ''}
            </span>
            {(selectedCategory !== 'all' || priceRange !== 'all' || searchQuery || onlyWishlist) && (
              <button type="button" className="reset-filters-btn" onClick={handleReset}>
                <FaUndo size={11} /> Reset Filters
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="shop-empty-state">
              <h3>No matching gifts found</h3>
              <p>Try clearing your search or switching to another category.</p>
              <button type="button" className="btn-wine" onClick={handleReset}>
                Show All Products
              </button>
            </div>
          ) : (
            <div className="shop-products-grid">
              {filteredProducts.map((item) => (
                <ProductCart key={item.id} product={item} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Shop;
