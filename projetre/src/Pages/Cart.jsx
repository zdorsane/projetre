import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Cart.css';

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Plain White Shirt",
      image: "👔",
      price: 59.00,
      quantity: 1
    }
  ]);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    
    setCartItems(items =>
      items.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="cart">
      <div className="container">
        {/* Breadcrumbs */}
        <div className="breadcrumbs">
          <span>HOME / SHOPPING CART</span>
        </div>

        <h1>Shopping Cart</h1>
        
        
        

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <h2>Your cart is empty</h2>
            <p>Discover our products and start shopping!</p>
            <Link to="/" className="continue-shopping-btn">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-content">
              {/* Cart Items Table */}
              <div className="cart-table">
                <div className="cart-header">
                  <div className="header-product">Product</div>
                  <div className="header-price">Price</div>
                  <div className="header-quantity">Quantity</div>
                  <div className="header-total">Total</div>
                </div>
                
                {cartItems.map(item => (
                  <div key={item.id} className="cart-item">
                    <div className="item-product">
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="remove-btn"
                      >
                        ×
                      </button>
                      <div className="item-image">{item.image}</div>
                      <div className="item-name">{item.name}</div>
                    </div>
                    <div className="item-price">${item.price.toFixed(2)}</div>
                    <div className="item-quantity">
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                        min="1"
                        className="quantity-input"
                      />
                    </div>
                    <div className="item-total">${(item.price * item.quantity).toFixed(2)}</div>
                  </div>
                ))}
              </div>

              {/* Cart Totals */}
              <div className="cart-totals">
                <h3>Cart Totals</h3>
                <div className="totals-row">
                  <span>Subtotal</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="totals-row">
                  <span>Shipping</span>
                  <span>FREE!!!</span>
                </div>
                <div className="totals-row total">
                  <span>Total</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <Link to="/checkout" className="proceed-checkout-btn">
                  PROCEED TO CHECKOUT
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;





