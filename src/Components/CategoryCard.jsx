import { Link } from 'react-router-dom';
import './Css/CategoryCard.css';

const CategoryCard = ({ id, text, subtitle, imageUrl }) => {
  return (
    <Link to={`/shop?category=${id || text.toLowerCase()}`} className="category-card-outer">
      <div className="category-card-image">
        <img src={imageUrl} alt={text} loading="lazy" />
      </div>
      <div className="category-card-text">
        <p>{text}</p>
        {subtitle && <small>{subtitle}</small>}
      </div>
    </Link>
  );
};

export default CategoryCard;
