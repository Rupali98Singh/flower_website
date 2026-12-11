import { Link } from 'react-router-dom';
import './Css/GiftCart.css';

const GiftCart = ({ text, imageUrl, category }) => {
  return (
    <Link to={`/shop?category=${category || 'gifts'}`} className="gift-cart-outer">
      <div className="gift-cart-image">
        <img src={imageUrl} alt={text} loading="lazy" />
      </div>
      <div className="gift-cart-text">
        <p>{text}</p>
      </div>
    </Link>
  );
};

export default GiftCart;
