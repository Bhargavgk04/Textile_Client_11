import { Link } from 'react-router-dom';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <Link to={`/product/${product._id}`} className="product-image-link">
        <div className="product-image-container">
          <img src={product.image} alt={product.name} className="product-image" />
          {!product.inStock && <span className="badge-out-of-stock">Out of Stock</span>}
        </div>
      </Link>
      
      <div className="product-info">
        <div className="product-meta">
          <span className="product-category">{product.category?.name}</span>
          <span className="product-price">₹{product.price.toFixed(2)}</span>
        </div>
        <Link to={`/product/${product._id}`} className="product-name-link">
          <h3 className="product-name">{product.name}</h3>
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
