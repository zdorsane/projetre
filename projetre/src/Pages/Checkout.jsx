import React from 'react';
import './Checkout.css';

function Checkout() {
  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <h3>Home / Checkout</h3>
        <h2>Billing details</h2>
        <form className="billing-form">
          <input type="text" placeholder="Full Name" />
          <input type="text" placeholder="Street address" />
          <input type="text" placeholder="Town / City" />
          <input type="text" placeholder="Phone" />
          <input type="email" placeholder="Email address" />
        </form>

        <div className="order-summary">
          <h2>Your order</h2>
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Plain White Shirt</td>
                <td>$59.00</td>
              </tr>
              <tr>
                <td><strong>Subtotal</strong></td>
                <td><strong>$59.00</strong></td>
              </tr>
            </tbody>
          </table>
          <div className="payment-info">
            <p>Cash on delivery. Please contact us if you require assistance or wish to make alternate arrangements.</p>
          </div>
          <button className="place-order-btn">Place Order</button>
        </div>
      </div>

      
    </div>
  );
}

export default Checkout;
