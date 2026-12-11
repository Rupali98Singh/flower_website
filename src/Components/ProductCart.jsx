import { FaStar, FaHeart, FaRegHeart, FaShoppingBag, FaEye } from 'react-icons/fa';
import { useStore } from '../context/useStore';
import './Css/ProductCart.css';

const ProductCart = ({ product, imageUrl, text }) => {
  const { addToCart, wishlist, toggleWishlist, setQuickViewProduct } = useStore();

  const item = product || {
    id: text,
    title: text,
    price: 1499,
    originalPrice: 1899,
    rating: 4.7,
    reviews: 2450,
    delivery: 'Today in 90 Mins',
    imageUrl,
  };

  const isWishlisted = wishlist.includes(item.id);
  const discountPct = item.originalPrice
    ? Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)
    : 0;

  return (
    <div className="product-cart-outer">
      <div className="product-cart-image" onClick={() => setQuickViewProduct(item)}>
        <img src={item.imageUrl} alt={item.title} loading="lazy" />

        {item.badge && <span className="product-badge">{item.badge}</span>}

        <button
          type="button"
          className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(item.id);
          }}
          aria-label="Toggle wishlist"
        >
          {isWishlisted ? <FaHeart size={14} /> : <FaRegHeart size={14} />}
        </button>

        <button
          type="button"
          className="quick-view-pill"
          onClick={(e) => {
            e.stopPropagation();
            setQuickViewProduct(item);
          }}
        >
          <FaEye size={12} /> Quick View
        </button>
      </div>

      <div className="product-cart-text">
        <h4
          className="product-card-title"
          title={item.title}
          onClick={() => setQuickViewProduct(item)}
        >
          {item.title}
        </h4>

        <div className="price-row">
          <strong className="price-current">₹{item.price}</strong>
          {item.originalPrice && <del className="price-old">₹{item.originalPrice}</del>}
          {discountPct > 0 && <span className="price-off">{discountPct}% OFF</span>}
        </div>

        <p className="delivery-line">
          Earliest Delivery: <span>{item.delivery || 'Today'}</span>
        </p>

        <div className="card-bottom-row">
          <div className="rating-pill">
            <FaStar size={11} />
            <span>{item.rating || 4.8}</span>
            <small>({(item.reviews || 1200).toLocaleString()})</small>
          </div>

          <button
            type="button"
            className="add-cart-btn"
            onClick={() => addToCart(item, 1)}
          >
            <FaShoppingBag size={12} /> Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCart;
