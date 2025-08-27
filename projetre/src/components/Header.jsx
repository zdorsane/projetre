import { Link } from 'react-router-dom';
import { useState } from 'react';
import logo from '../assets/logo.png';
import './Header.css';

const Header = () => {
  const [cartItemCount] = useState(1); // Simuler 1 article dans le panier

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo à gauche */}
        <Link to="/" className="logo">
          <img src={logo} alt="NorthStar Logo" className="logo-image" />
        </Link>
        
        {/* Navigation au centre */}
        <nav className="nav">
          <Link to="/" className="nav-link active">HOME</Link>
          <Link to="/about" className="nav-link">ABOUT</Link>
          <Link to="/contact" className="nav-link">CONTACT US</Link>
        </nav>
        
        {/* Icônes d'action à droite */}
        <div className="header-actions">
          <button className="profile-btn">👤</button>
          <Link to="/cart" className="cart-btn">
            🛒
            {cartItemCount > 0 && (
              <span className="cart-badge">{cartItemCount}</span>
            )}
          </Link>
          <button className="menu-btn">☰</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
