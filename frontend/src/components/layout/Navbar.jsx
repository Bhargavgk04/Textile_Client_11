import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const { cartCount } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/category/all?search=${searchQuery}`);
      setSearchQuery('');
    }
  };

  return (
    <motion.header 
      className={`navbar-container ${isScrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.2, 1, 0.3, 1] }}
    >
      <div className="navbar-inner container">
        <div className="navbar-left">
          <button className="icon-btn mobile-menu-btn"><Menu size={20} /></button>
          <Link to="/" className="brand-logo">
            <motion.span
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              DEV TEXTILE
            </motion.span>
          </Link>
        </div>

        <div className="navbar-center">
          <nav className="desktop-nav">
            <Link to="/category/newarrivals" className="nav-link">New Arrivals</Link>
            <Link to="/category/all" className="nav-link">Products</Link>
            <Link to="/categories" className="nav-link">Categories</Link>
          </nav>
        </div>

        <div className="navbar-right">
          <form onSubmit={handleSearch} className="search-form" style={{ display: 'flex', alignItems: 'center' }}>
            <motion.div 
              className="search-input-wrapper"
              whileFocus={{ width: 180 }}
            >
              <input 
                type="text" 
                placeholder="Search products..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </motion.div>
            <button type="submit" className="icon-btn" style={{ marginLeft: '4px' }}><Search size={20} /></button>
          </form>
        </div>
      </div>
    </motion.header>
  );
};

export default Navbar;
