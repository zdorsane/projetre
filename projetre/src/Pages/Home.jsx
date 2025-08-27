import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import useProducts from '../hooks/useProducts';
import LoadingSpinner from '../components/LoadingSpinner';
import './Home.css';

// Import des images
import bck from '../assets/bck.jpg';
import free from '../assets/free.png';
import securite from '../assets/securite.png';
import support from '../assets/support.png';
import days from '../assets/days.png';

const Home = () => {
  // Utiliser le hook personnalisé pour récupérer les produits
  const { products, loading, error } = useProducts(20);

  // Séparer les produits en "New Arrivals" (premiers 8), "Top Sellers" (8 suivants) et "Featured Products" (4 restants)
  const newArrivals = products.slice(0, 8);
  const topSellers = products.slice(8, 16); // 8 produits (8 à 15)
  const featuredProducts = products.slice(16, 20); // 4 produits restants (16 à 19)

  // Composant ProductCard réutilisable
  const ProductCard = ({ product }) => (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.title} className="product-image" />
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.title}</h3>
        <div className="product-price">
          <span className="current-price">${product.price}</span>
        </div>
      </div>
    </div>
  );

  // Composant ProductSection réutilisable avec gestion du chargement
  const ProductSection = ({ title, subtitle, products, className = "" }) => (
    <section className={`section ${className}`}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{title}</h2>
          {subtitle && <p className="section-subtitle">{subtitle}</p>}
        </div>
        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <div className="error-message">
            <p>Erreur: {error}</p>
          </div>
        ) : (
          <div className="products-grid">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );

  return (
    <div className="home">
      {/* Hero Section avec grande image + bouton SHOP NOW */}
      <section className="hero" style={{ backgroundImage: `url(${bck})` }}>
        <div className="hero-content">
          <h1 className="hero-title">STYLIST PICKS BEAT THE HEAT</h1>
          <div className="hero-buttons">
            <Link to="/cart" className="cta-button primary">
              SHOP NOW
            </Link>
          </div>
        </div>
      </section>

      {/* Discover NEW Arrivals */}
      <ProductSection 
        title="Discover NEW Arrivals" 
        subtitle="Latest creations from our designers"
        products={newArrivals} 
        className="new-arrivals"
      />

      {/* Services Section - Free Shipping, Support 24/7, etc. */}
      <section className="services-section">
        <div className="container">
          <div className="services-grid">
            <div className="service">
              <div className="service-icon">
                <img src={free} alt="Free Shipping" className="service-icon-image" />
              </div>
              <h3 className="service-title">FREE SHIPPING</h3>
              <p className="service-description">Enjoy free shipping on all orders above $100</p>
            </div>
            <div className="service">
              <div className="service-icon">
                <img src={support} alt="Support 24/7" className="service-icon-image" />
              </div>
              <h3 className="service-title">SUPPORT 24/7</h3>
              <p className="service-description">Our support team is there to help you for queries</p>
            </div>
            <div className="service">
              <div className="service-icon">
                <img src={days} alt="30 Days Return" className="service-icon-image" />
              </div>
              <h3 className="service-title">30 DAYS RETURN</h3>
              <p className="service-description">Simply return it within 30 days for an exchange</p>
            </div>
            <div className="service">
              <div className="service-icon">
                <img src={securite} alt="100% Payment Secure" className="service-icon-image" />
              </div>
              <h3 className="service-title">100% PAYMENT SECURE</h3>
              <p className="service-description">Our payments are secured with 256 bit encryption</p>
            </div>
          </div>
        </div>
      </section>

      {/* Peace of Mind + Buy 2 Get 1 Free - Deux gros blocs */}
      <section className="promo-blocks">
        <div className="container">
          <div className="promo-blocks-grid">
            <div className="promo-block peace-of-mind-block">
              <div className="promo-content">
                <h2>PEACE OF MIND</h2>
                <p>A one-stop platform for all your fashion needs, hassle-free. Buy with a peace of mind.</p>
                <Link to="/cart" className="promo-button">
                  BUY NOW
                </Link>
              </div>
            </div>
            <div className="promo-block buy-2-get-1-block">
              <div className="promo-content">
                <h2>BUY 2 GET 1 FREE</h2>
                <p>End of season sale. Buy any 2 items of your choice and get 1 free.</p>
                <Link to="/cart" className="promo-button">
                  BUY NOW
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Sellers */}
      <ProductSection
        title="Top Sellers"
        subtitle="Browse our top-selling products"
        products={topSellers}
        className="top-sellers"
      />

      {/* Featured Products - Nouvelle section pour les 4 produits restants */}
      <ProductSection
        title="Featured Products"
        subtitle="Handpicked items just for you"
        products={featuredProducts}
        className="featured-products"
      />

      {/* Shop Now avant footer - juste le bouton */}
      <section className="shop-now-simple">
        <div className="container">
          <div className="shop-now-simple-content">
            <Link to="/cart" className="shop-now-simple-button">
              SHOP NOW
            </Link>
            <Link to="/checkout" className="shop-now-simple-button checkout-test">
              TEST CHECKOUT
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
