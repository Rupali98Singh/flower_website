import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  IoIosSearch,
  IoMdPerson,
  IoMdHeartEmpty,
  IoMdClose,
  IoMdMenu,
} from 'react-icons/io';
import { FaCartPlus, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import { IoHomeSharp } from 'react-icons/io5';
import { useStore } from '../context/useStore';
import { CITIES } from '../data/catalog';
import '../Components/Css/Header.css';

const Header = () => {
  const {
    cartCount,
    wishlist,
    searchQuery,
    setSearchQuery,
    selectedCity,
    setSelectedCity,
    setIsCartOpen,
    setIsLoginOpen,
    user,
    showToast,
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate('/shop');
  };

  return (
    <header className="flowera-header">
      {/* Top utility strip matching flowera.in */}
      <div className="header-top-strip">
        <div className="flowera-container header-top-inner">
          <div className="header-promo-pill">
            <span>Same-Day &amp; Midnight Delivery in 550+ Cities</span>
          </div>
          <div className="header-top-links">
            <Link to="/contact">Support</Link>
            <Link to="/shop?filter=offers">Offers</Link>
            <Link to="/contact?topic=vendor">Become a Vendor</Link>
            <Link to="/contact?topic=corporate">Corporate Tie-ups</Link>
            <a href="tel:+917828981660" className="header-phone">
              <FaPhoneAlt size={11} /> +91 7828981660
            </a>
          </div>
        </div>
      </div>

      {/* Main header bar */}
      <div className="header-main-bar">
        <div className="flowera-container header-main-inner">
          <div className="header-brand-left">
            <button
              type="button"
              className="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <IoMdClose size={24} /> : <IoMdMenu size={24} />}
            </button>
            <Link to="/" className="logo">
              <img src="/image/logo.webp" alt="Flowera.in — Unboxed Surprise" />
            </Link>
          </div>

          {/* City selector pill */}
          <div className="city-selector-box">
            <FaMapMarkerAlt className="city-pin" />
            <div className="city-select-wrap">
              <small>Deliver to</small>
              <select
                value={selectedCity}
                onChange={(e) => {
                  setSelectedCity(e.target.value);
                  showToast(`Delivery city set to ${e.target.value}`);
                }}
                aria-label="Select delivery city"
              >
                {CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Search bar */}
          <form className="search-outer" onSubmit={handleSearchSubmit}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search flowers, cakes, combos, gifts..."
              className="header-search-input"
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <IoMdClose size={18} />
              </button>
            )}
            <button type="submit" className="search-icon" aria-label="Search">
              <IoIosSearch />
            </button>
          </form>

          {/* Action buttons */}
          <div className="header-btns">
            <button
              type="button"
              className="header-action-btn"
              onClick={() => setIsLoginOpen(true)}
            >
              <span className="icon-badge-wrap">
                <IoMdPerson size={22} />
              </span>
              <span className="header-action-label">
                {user ? (
                  user.name.split(' ')[0]
                ) : (
                  <>
                    <span className="login-text-full">Login/Signup</span>
                    <span className="login-text-short">Login</span>
                  </>
                )}
              </span>
            </button>

            <button
              type="button"
              className="header-action-btn"
              onClick={() => navigate('/shop?wishlist=true')}
            >
              <span className="icon-badge-wrap">
                <IoMdHeartEmpty size={22} />
                {wishlist.length > 0 && (
                  <span className="header-count-badge">{wishlist.length}</span>
                )}
              </span>
              <span className="header-action-label">Wishlist</span>
            </button>

            <button
              type="button"
              className="header-action-btn"
              onClick={() => setIsCartOpen(true)}
            >
              <span className="icon-badge-wrap">
                <FaCartPlus size={20} />
                <span className="header-count-badge">{cartCount}</span>
              </span>
              <span className="header-action-label">Cart</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom burgundy navigation bar */}
      <nav className={`header-bottom-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="flowera-container">
          <ul>
            <li>
              <NavLink
                className={({ isActive }) => `navlinks ${isActive ? 'navActive' : ''}`}
                to="/"
                onClick={() => setMobileMenuOpen(false)}
              >
                <IoHomeSharp size={15} /> Home
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => `navlinks ${isActive ? 'navActive' : ''}`}
                to="/shop?category=flowers"
                onClick={() => setMobileMenuOpen(false)}
              >
                Flowers
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => `navlinks ${isActive ? 'navActive' : ''}`}
                to="/shop?category=cakes"
                onClick={() => setMobileMenuOpen(false)}
              >
                Cakes
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => `navlinks ${isActive ? 'navActive' : ''}`}
                to="/shop?category=combos"
                onClick={() => setMobileMenuOpen(false)}
              >
                Combos
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => `navlinks ${isActive ? 'navActive' : ''}`}
                to="/shop"
                onClick={() => setMobileMenuOpen(false)}
              >
                Shop All
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => `navlinks ${isActive ? 'navActive' : ''}`}
                to="/gallery"
                onClick={() => setMobileMenuOpen(false)}
              >
                Gallery
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => `navlinks ${isActive ? 'navActive' : ''}`}
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
              >
                About Us
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => `navlinks ${isActive ? 'navActive' : ''}`}
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;
