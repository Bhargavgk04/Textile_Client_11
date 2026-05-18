import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../../services/api';
import './Home.css';

// Import local fallback images
import heroImage from '../../assets/hero_textile.png';
import categoryImage from '../../assets/category_textile.png';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          api.get('/products'),
          api.get('/categories')
        ]);
        setProducts(prodRes.data);
        setCategories(catRes.data);
      } catch (err) {
        console.error('Failed to fetch data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.2, 1, 0.3, 1] }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <motion.div 
          className="hero-content container"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            The Art of <br />Fine Textiles
          </motion.h1>
          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Discover our curated collection of premium fabrics, <br />crafted for elegance and enduring quality.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Link to="/category/all" className="btn-primary">Shop Collection</Link>
          </motion.div>
        </motion.div>
        <div className="hero-image-container">
          <motion.img 
            src={heroImage} 
            alt="Premium Textile" 
            className="hero-image"
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        </div>
      </section>

      {/* Featured Categories */}
      <section className="categories-section container mt-xxl mb-xxl">
        <motion.div 
          className="section-header text-center mb-xl"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeIn}
        >
          <h2 className="section-title">Explore by Material</h2>
          <p className="section-subtitle">Sourced from the finest mills around the world</p>
        </motion.div>
        
        <motion.div 
          className="category-grid"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {categories.slice(0, 3).map(category => (
            <motion.div key={category._id} variants={fadeIn}>
              <Link to={`/category/${category.name.toLowerCase()}`} className="category-card">
                <div className="category-image-wrapper">
                  <img src={category.image || categoryImage} alt={category.name} />
                </div>
                <h3 className="category-name">{category.name}</h3>
              </Link>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="text-center mt-lg"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeIn}
        >
          <Link to="/categories" className="btn-outline">View All Categories</Link>
        </motion.div>
      </section>

      {/* Featured Products */}
      <section className="featured-section bg-alt pt-xxl pb-xxl">
        <div className="container">
          <motion.div 
            className="section-header text-center mb-xl"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="section-title">New Arrivals</h2>
            <p className="section-subtitle">Latest additions to our exclusive inventory</p>
          </motion.div>

          {loading ? (
            <div className="text-center p-xl">Loading masterpieces...</div>
          ) : (
            <motion.div 
              className="product-grid"
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              {products.slice(0, 4).map(product => (
                <motion.div 
                  key={product._id} 
                  className="product-card"
                  variants={fadeIn}
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <Link to={`/product/${product._id}`}>
                    <div className="product-image-wrapper">
                      <img src={product.image} alt={product.name} />
                      <div className="product-overlay">
                        <span className="view-details">View Details</span>
                      </div>
                    </div>
                    <div className="product-info">
                      <h3 className="product-name">{product.name}</h3>
                      <p className="product-price">₹{product.price.toFixed(2)}</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}

          <motion.div 
            className="text-center mt-xl"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <Link to="/category/all" className="btn-outline">View All Products</Link>
          </motion.div>
        </div>
      </section>

      {/* Brand Ethos */}
      <section className="ethos-section container mt-xxl mb-xxl text-center">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeIn}
        >
          <h2 className="ethos-title">Quality Without Compromise</h2>
          <p className="ethos-text max-width-md mx-auto">
            At DEV TEXTILE, we believe that the foundation of great design starts with the fabric. 
            We spend months sourcing the perfect yarns and weaves to ensure every yard exceeds 
            the highest standards of luxury and durability.
          </p>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
