import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h4>COMPANY INFO</h4>
          <ul>
            <li><a href="/about">About Us</a></li>
            <li><a href="/blog">Latest Posts</a></li>
            <li><a href="/contact">Contact Us</a></li>
            <li><a href="/shop">Shop</a></li>
          </ul>
        </div>
    
        <div className="footer-section">
          <h4>HELP LINKS</h4>
          <ul>
            <li><a href="/tracking">Tracking</a></li>
            <li><a href="/order-status">Order Status</a></li>
            <li><a href="/delivery">Delivery</a></li>
            <li><a href="/shipping">Shipping Info</a></li>
            <li><a href="/faq">FAQ</a></li>
          </ul>
        </div>
        
        
        <div className="footer-section">
          <h4>USEFUL LINKS</h4>
          <ul>
            <li><a href="/special-offers">Special Offers</a></li>
            <li><a href="/gift-cards">Gift Cards</a></li>
            <li><a href="/advertising">Advertising</a></li>
            <li><a href="/terms">Terms of Use</a></li>
          </ul>
        </div>
        
        
        <div className="footer-section">
          <h4>GET IN THE KNOW</h4>
          <div className="newsletter">
            <input type="email" placeholder="Enter email" />
            <button className="newsletter-btn">&gt;</button>
          </div>
        </div>
      </div>
      
      
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <div className="footer-left">
            <p className="copyright">© 2020 NorthStar eCommerce</p>
            <div className="legal-links">
              <a href="/privacy">Privacy Policy</a>
              <a href="/terms">Terms & Conditions</a>
            </div>
          </div>
          
          <div className="footer-right">
            <div className="payment-methods">
              <span className="payment-method">VISA</span>
              <span className="payment-method">💳</span>
              <span className="payment-method">PayPal</span>
              <span className="payment-method">VISA Electron</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
