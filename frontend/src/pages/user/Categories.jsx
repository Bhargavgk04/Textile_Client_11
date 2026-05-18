import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../../services/api';
import './Categories.css';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await api.get('/categories');
        setCategories(data);
      } catch (err) {
        setError('Failed to load categories');
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  if (loading) {
    return (
      <div className="container" style={{ padding: '8rem 0', textAlign: 'center' }}>
        <motion.div
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ fontSize: '1.2rem', color: 'var(--color-accent)', fontFamily: 'var(--font-serif)' }}
        >
          Loading categories...
        </motion.div>
      </div>
    );
  }

  return (
    <div className="categories-page-container container">
      <div className="categories-header">
        <h1 className="categories-title">Categories</h1>
        <p className="categories-subtitle">Browse our collection by category</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="categories-grid">
        {categories.map((category, index) => (
          <motion.div
            key={category._id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Link 
              to={`/category/${category.name.toLowerCase()}`} 
              className="category-card"
            >
              <div className="category-image-wrapper">
                {category.image ? (
                  <img 
                    src={category.image} 
                    alt={category.name} 
                    className="category-image" 
                  />
                ) : (
                  <div className="category-image-placeholder">
                    <span>{category.name.charAt(0)}</span>
                  </div>
                )}
              </div>
              <div className="category-info">
                <h3 className="category-name">{category.name}</h3>
                {category.description && (
                  <p className="category-description">{category.description}</p>
                )}
                {category.parentCategory?.name && (
                  <span className="category-parent">Part of: {category.parentCategory.name}</span>
                )}
              </div>
            </Link>
          </motion.div>
        ))}
        {categories.length === 0 && (
          <div className="no-categories">
            <h2>No categories found</h2>
            <p>Check back later for new categories</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Categories;