import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../../services/api';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [estQuantity, setEstQuantity] = useState(1);
  const [totalEstimate, setTotalEstimate] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
        setTotalEstimate(data.price * 1);
      } catch (err) {
        setError('Product not found');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  useEffect(() => {
    if (product) {
      setTotalEstimate(product.price * estQuantity);
    }
  }, [estQuantity, product]);

  if (loading) {
    return (
      <div className="container" style={{ padding: '8rem 0', textAlign: 'center' }}>
        <motion.div
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ fontSize: '1.2rem', color: 'var(--color-accent)', fontFamily: 'var(--font-serif)' }}
        >
          Curating textile details...
        </motion.div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-serif)' }}>{error || 'Product not found'}</h2>
        <Link to="/category/all" className="btn-outline mt-md">Return to Collection</Link>
      </div>
    );
  }

  return (
    <div className="product-details-container container">
      <div className="product-details-grid">
        <motion.div 
          className="product-details-image-col"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="image-wrapper">
            <img src={product.image} alt={product.name} className="main-product-image" />
            <div className="image-overlay"></div>
          </div>
        </motion.div>
        
        <motion.div 
          className="product-details-info-col"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <nav className="breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <Link to={`/category/${product.category?.name?.toLowerCase() || 'all'}`}>{product.category?.name || 'Collection'}</Link>
            <span className="sep">/</span>
            <span className="current">{product.name}</span>
          </nav>

          <h1 className="details-title">{product.name}</h1>
          <div className="details-meta">
            <span className="meta-price">₹{product.price.toFixed(2)} <small>per unit</small></span>
            <span className={`meta-availability ${product.availability?.toLowerCase().includes('stock') ? 'in-stock' : 'out-stock'}`}>
              {product.availability}
            </span>
          </div>
          
          <div className="details-divider"></div>

          <p className="details-description">{product.description}</p>
          
          <div className="specs-grid">
            <div className="spec-item">
              <span className="spec-label">Dimensions</span>
              <span className="spec-value">{product.size}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Weight</span>
              <span className="spec-value">{product.weight}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Quality (GSM)</span>
              <span className="spec-value">{product.gsm} GSM</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Category</span>
              <span className="spec-value">{product.category?.name}</span>
            </div>
          </div>

          <div className="estimation-card">
            <h3 className="estimation-title">Bulk Price Estimation</h3>
            <p className="estimation-subtitle">Enter quantity for a quick cost projection</p>
            
            <div className="estimation-controls">
              <div className="est-input-group">
                <label>Quantity</label>
                <input 
                  type="number" 
                  min="1" 
                  value={estQuantity} 
                  onChange={(e) => setEstQuantity(Math.max(1, parseInt(e.target.value) || 0))}
                  className="est-input"
                />
              </div>
              <div className="est-result-group">
                <label>Estimated Total</label>
                <div className="est-total">₹{totalEstimate.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
              </div>
            </div>
            
            <button className="btn-primary full-width inquiry-btn">
              Inquire for Bulk Order
            </button>
          </div>

          <div className="product-features">
            <div className="feature">
              <span className="feature-icon">✦</span>
              <span className="feature-text">Premium Turkish Cotton</span>
            </div>
            <div className="feature">
              <span className="feature-icon">✦</span>
              <span className="feature-text">High Absorbency & Softness</span>
            </div>
            <div className="feature">
              <span className="feature-icon">✦</span>
              <span className="feature-text">Eco-Friendly Production</span>
            </div>
          </div>

        </motion.div>
      </div>
    </div>
  );
};

export default ProductDetails;
