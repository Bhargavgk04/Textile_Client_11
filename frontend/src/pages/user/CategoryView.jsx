import { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ProductCard from '../../components/product/ProductCard';
import api from '../../services/api';
import './CategoryView.css';

const CategoryView = () => {
  const { categoryName } = useParams();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const isAllProducts = categoryName.toLowerCase() === 'all';

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const url = searchQuery ? `/products?keyword=${searchQuery}` : `/products`;
        const { data } = await api.get(url);
        
        let filteredProducts = data;
        
        if (categoryName.toLowerCase() === 'newarrivals') {
          const thirtyDaysAgo = new Date();
          thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
          filteredProducts = data.filter(p => {
            const createdAt = p.createdAt ? new Date(p.createdAt) : null;
            return createdAt && createdAt >= thirtyDaysAgo;
          });
          filteredProducts.reverse();
        } else if (!isAllProducts) {
          filteredProducts = data.filter(p => p.category?.name.toLowerCase() === categoryName.toLowerCase());
        }

        if (!isAllProducts) {
          if (sortBy === 'price-low') {
            filteredProducts.sort((a, b) => a.price - b.price);
          } else if (sortBy === 'price-high') {
            filteredProducts.sort((a, b) => b.price - a.price);
          } else {
            filteredProducts.reverse();
          }
        }

        setProducts([...filteredProducts]);
      } catch (err) {
        setError('Failed to load products');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [categoryName, searchQuery, sortBy, isAllProducts]);

  const groupedProducts = isAllProducts 
    ? products.reduce((acc, product) => {
        const catName = product.category?.name || 'Uncategorized';
        if (!acc[catName]) acc[catName] = [];
        acc[catName].push(product);
        return acc;
      }, {})
    : {};

  return (
    <div className="category-view-container container">
      <div className="category-header">
        <h1 className="category-title">
        {isAllProducts ? 'All Collections' : 
         categoryName.toLowerCase() === 'newarrivals' ? 'New Arrivals' : categoryName}
      </h1>
        <p className="category-count">{products.length} Products</p>
      </div>

      {!isAllProducts && (
        <div className="category-filters">
          <select 
            className="filter-btn" 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            style={{ background: 'transparent', border: 'none', cursor: 'pointer', outline: 'none' }}
          >
            <option value="newest">Sort by: Newest</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem' }}>Loading products...</div>
      ) : error ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'red' }}>{error}</div>
      ) : products.length === 0 ? (
        <div className="no-products">
          <h2>No products found in this category.</h2>
        </div>
      ) : isAllProducts ? (
        <div className="grouped-products">
          {Object.entries(groupedProducts).map(([catName, catProducts]) => (
            <motion.div 
              key={catName} 
              className="product-category-group"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="category-group-header">
                <h2 className="category-group-title">{catName}</h2>
                <Link to={`/category/${catName.toLowerCase()}`} className="view-all-link">
                  View All →
                </Link>
              </div>
              <div className="products-grid">
                {catProducts.slice(0, 4).map(product => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
              {catProducts.length > 4 && (
                <Link to={`/category/${catName.toLowerCase()}`} className="show-more-btn">
                  Show More {catName} ({catProducts.length - 4} more)
                </Link>
              )}
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="products-grid">
          {products.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryView;
