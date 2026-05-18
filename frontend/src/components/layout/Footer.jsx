import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="container footer-inner">
        <div className="footer-col">
          <h3 className="footer-title">DEV TEXTILE</h3>
          <p className="footer-text">
            Crafting premium textiles since 2026. Discover our exquisite collection of cotton, silk, and linen fabrics designed for luxury and durability.
          </p>
        </div>
        <div className="footer-col">
          <h4 className="footer-heading">Shop</h4>
          <nav className="footer-nav">
            <Link to="/category/cotton">Cotton</Link>
            <Link to="/category/silk">Silk</Link>
            <Link to="/category/linen">Linen</Link>
            <Link to="/category/all">All Fabrics</Link>
          </nav>
        </div>
        <div className="footer-col">
          <h4 className="footer-heading">Company</h4>
          <nav className="footer-nav">
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/terms">Terms of Service</Link>
            <Link to="/privacy">Privacy Policy</Link>
          </nav>
        </div>
        <div className="footer-col">
          <h4 className="footer-heading">Newsletter</h4>
          <p className="footer-text">Subscribe to receive updates, access to exclusive deals, and more.</p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Enter your email address" className="form-input" />
            <button type="submit" className="btn-outline">Subscribe</button>
          </form>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Dev Textile. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
