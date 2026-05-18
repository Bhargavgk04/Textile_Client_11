import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import './Cart.css';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="cart-page-container container text-center" style={{ padding: '6rem 0' }}>
        <h1 className="cart-title">Your Bag is Empty</h1>
        <p className="mb-lg">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/category/all" className="btn-primary">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="cart-page-container container">
      <h1 className="cart-title">Shopping Bag</h1>
      
      <div className="cart-grid">
        <div className="cart-items-list">
          {cartItems.map((item) => (
            <div key={item._id} className="cart-item">
              <div className="cart-item-image">
                <img src={item.image} alt={item.name} />
              </div>
              
              <div className="cart-item-details">
                <div className="cart-item-header">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <span className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
                <p className="cart-item-category">{item.category?.name || 'Textile'}</p>
                
                <div className="cart-item-actions">
                  <div className="qty-controls">
                    <button 
                      className="qty-btn" 
                      onClick={() => updateQuantity(item._id, item.quantity - 1)}
                    >
                      <Minus size={14} />
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button 
                      className="qty-btn" 
                      onClick={() => updateQuantity(item._id, item.quantity + 1)}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  
                  <button 
                    className="remove-btn" 
                    onClick={() => removeFromCart(item._id)}
                  >
                    <Trash2 size={16} />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary-side">
          <div className="cart-summary-box">
            <h2 className="summary-title">Order Summary</h2>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Estimated Shipping</span>
              <span>Free</span>
            </div>
            <div className="summary-row">
              <span>Estimated Tax</span>
              <span>$0.00</span>
            </div>
            
            <div className="summary-divider"></div>
            
            <div className="summary-row summary-total">
              <span>Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            
            <button className="btn-primary full-width mt-lg" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              Checkout <ArrowRight size={18} />
            </button>
            
            <p style={{ fontSize: '0.75rem', textAlign: 'center', marginTop: '1rem', color: 'var(--color-accent)' }}>
              Complimentary shipping on all orders over $500.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
