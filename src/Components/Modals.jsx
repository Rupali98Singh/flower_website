import { useState } from 'react';
import { IoMdClose } from 'react-icons/io';
import { FaTrash, FaPlus, FaMinus, FaShoppingBag, FaCheckCircle, FaStar } from 'react-icons/fa';
import { useStore } from '../context/useStore';
import './Css/Modals.css';

export const CartDrawer = () => {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    updateCartQty,
    removeFromCart,
    clearCart,
    selectedCity,
    showToast,
  } = useStore();

  const [deliverySlot, setDeliverySlot] = useState('Express 90 Mins');
  const [giftNote, setGiftNote] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isCartOpen) return null;

  const deliveryFee = cartSubtotal >= 1499 || cartSubtotal === 0 ? 0 : 99;
  const total = cartSubtotal + deliveryFee;

  const handleCheckout = () => {
    setOrderPlaced(true);
    setTimeout(() => {
      clearCart();
      setOrderPlaced(false);
      setIsCartOpen(false);
      showToast(`Order confirmed for ${selectedCity}!`);
    }, 1800);
  };

  return (
    <div className="drawer-backdrop" onClick={() => setIsCartOpen(false)}>
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <h3>Your Surprise Bag ({cartCount})</h3>
            <small>Delivering to {selectedCity}</small>
          </div>
          <button
            type="button"
            className="drawer-close-btn"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
          >
            <IoMdClose size={22} />
          </button>
        </div>

        <div className="drawer-body">
          {orderPlaced ? (
            <div className="order-success-state">
              <FaCheckCircle size={54} color="#1f7a4c" />
              <h4>Order Placed Successfully!</h4>
              <p>
                Your fresh surprise is being prepared in {selectedCity} for{' '}
                <strong>{deliverySlot}</strong>.
              </p>
            </div>
          ) : cart.length === 0 ? (
            <div className="empty-cart-state">
              <FaShoppingBag size={46} color="#c99dab" />
              <h4>Your bag is empty</h4>
              <p>Add fresh bouquets, designer cakes, or combo surprises to get started.</p>
              <button
                type="button"
                className="btn-wine"
                onClick={() => setIsCartOpen(false)}
              >
                Explore Flowers &amp; Cakes
              </button>
            </div>
          ) : (
            <>
              <div className="cart-items-list">
                {cart.map((item) => (
                  <div key={item.id} className="cart-item-card">
                    <img src={item.imageUrl} alt={item.title} />
                    <div className="cart-item-info">
                      <h5>{item.title}</h5>
                      <div className="cart-item-price">
                        <strong>₹{item.price}</strong>
                        {item.originalPrice && <del>₹{item.originalPrice}</del>}
                      </div>
                      <div className="cart-qty-row">
                        <div className="qty-stepper">
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, -1)}
                            aria-label="Decrease quantity"
                          >
                            <FaMinus size={10} />
                          </button>
                          <span>{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, 1)}
                            aria-label="Increase quantity"
                          >
                            <FaPlus size={10} />
                          </button>
                        </div>
                        <button
                          type="button"
                          className="remove-item-btn"
                          onClick={() => removeFromCart(item.id)}
                          aria-label="Remove item"
                        >
                          <FaTrash size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-extra-box">
                <label>Delivery Slot</label>
                <div className="slot-pills">
                  {['Express 90 Mins', 'Same Day (3 Hrs)', 'Midnight (11 PM)'].map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      className={deliverySlot === slot ? 'active' : ''}
                      onClick={() => setDeliverySlot(slot)}
                    >
                      {slot}
                    </button>
                  ))}
                </div>

                <label htmlFor="gift-note">Free Message Card Note</label>
                <textarea
                  id="gift-note"
                  rows={2}
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="Write a heartfelt note for your loved one..."
                />
              </div>
            </>
          )}
        </div>

        {cart.length > 0 && !orderPlaced && (
          <div className="drawer-footer">
            <div className="summary-line">
              <span>Subtotal</span>
              <span>₹{cartSubtotal}</span>
            </div>
            <div className="summary-line">
              <span>Delivery ({deliverySlot})</span>
              <span className={deliveryFee === 0 ? 'free-tag' : ''}>
                {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
              </span>
            </div>
            <div className="summary-line total">
              <span>Total Payable</span>
              <span>₹{total}</span>
            </div>
            <button type="button" className="btn-wine checkout-full-btn" onClick={handleCheckout}>
              Proceed to Checkout • ₹{total}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};

export const LoginModal = () => {
  const { isLoginOpen, setIsLoginOpen, user, setUser, showToast } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  if (!isLoginOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setUser({ name: name.trim(), phone: phone.trim() });
    setIsLoginOpen(false);
    showToast(`Welcome to Flowera.in, ${name.trim()}!`);
  };

  return (
    <div className="modal-backdrop-custom" onClick={() => setIsLoginOpen(false)}>
      <div className="modal-card-custom" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-x"
          onClick={() => setIsLoginOpen(false)}
          aria-label="Close modal"
        >
          <IoMdClose size={22} />
        </button>

        <div className="login-modal-head">
          <img src="/image/logo.webp" alt="Flowera.in" />
          <h3>{user ? 'Account Profile' : 'Login / Sign Up'}</h3>
          <p>
            {user
              ? 'Manage your saved celebrations and quick checkout'
              : 'Sign in for express checkout and order tracking'}
          </p>
        </div>

        {user ? (
          <div className="logged-in-box">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
            <button
              type="button"
              className="btn-wine"
              onClick={() => {
                setUser(null);
                setIsLoginOpen(false);
                showToast('Logged out successfully');
              }}
            >
              Logout
            </button>
          </div>
        ) : (
          <form className="login-form-box" onSubmit={handleSubmit}>
            <div className="form-group-custom">
              <label>Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aarav Mehta"
                required
              />
            </div>
            <div className="form-group-custom">
              <label>Mobile Number or Email</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. +91 98765 43210"
                required
              />
            </div>
            <button type="submit" className="btn-wine checkout-full-btn">
              Continue to Flowera.in
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export const QuickViewModal = () => {
  const { quickViewProduct, setQuickViewProduct, addToCart, selectedCity } = useStore();
  const [qty, setQty] = useState(1);

  if (!quickViewProduct) return null;

  const discountPct = quickViewProduct.originalPrice
    ? Math.round(
        ((quickViewProduct.originalPrice - quickViewProduct.price) /
          quickViewProduct.originalPrice) *
          100
      )
    : 0;

  return (
    <div className="modal-backdrop-custom" onClick={() => setQuickViewProduct(null)}>
      <div className="quick-view-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-x"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close quick view"
        >
          <IoMdClose size={22} />
        </button>

        <div className="qv-grid">
          <div className="qv-image-box">
            <img src={quickViewProduct.imageUrl} alt={quickViewProduct.title} />
            {quickViewProduct.badge && (
              <span className="qv-badge">{quickViewProduct.badge}</span>
            )}
          </div>

          <div className="qv-info">
            <span className="qv-category">{quickViewProduct.category.toUpperCase()}</span>
            <h3>{quickViewProduct.title}</h3>

            <div className="qv-rating-row">
              <span className="rating-chip">
                <FaStar size={12} /> {quickViewProduct.rating}
              </span>
              <small>{quickViewProduct.reviews.toLocaleString()} Verified Reviews</small>
            </div>

            <div className="qv-price-row">
              <strong>₹{quickViewProduct.price}</strong>
              {quickViewProduct.originalPrice && (
                <del>₹{quickViewProduct.originalPrice}</del>
              )}
              {discountPct > 0 && <span className="discount-pill">{discountPct}% OFF</span>}
            </div>

            <p className="qv-desc">{quickViewProduct.description}</p>

            {quickViewProduct.includes && (
              <div className="qv-includes">
                <h6>What’s Included:</h6>
                <ul>
                  {quickViewProduct.includes.map((inc) => (
                    <li key={inc}>{inc}</li>
                  ))}
                </ul>
              </div>
            )}

            <p className="qv-delivery-line">
              Earliest delivery in <strong>{selectedCity}</strong>:{' '}
              <span>{quickViewProduct.delivery}</span>
            </p>

            <div className="qv-actions">
              <div className="qty-stepper large">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                  <FaMinus size={11} />
                </button>
                <span>{qty}</span>
                <button type="button" onClick={() => setQty((q) => q + 1)}>
                  <FaPlus size={11} />
                </button>
              </div>
              <button
                type="button"
                className="btn-wine qv-add-btn"
                onClick={() => {
                  addToCart(quickViewProduct, qty);
                  setQuickViewProduct(null);
                  setQty(1);
                }}
              >
                Add to Bag • ₹{quickViewProduct.price * qty}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
