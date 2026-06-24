import { useState } from 'react';
import './HomePage.css';

const services = [
  { id: 1, name: 'Sell Phone', icon: '📱' },
  { id: 2, name: 'Buy Gadgets', icon: '🎧' },
  { id: 3, name: 'Buy Phone', icon: '📱' },
  { id: 4, name: 'Buy Laptops', icon: '💻' },
  { id: 5, name: 'Repair Phone', icon: '🔧' },
  { id: 6, name: 'Repair Laptop', icon: '⚙️' },
  { id: 7, name: 'Find New Phone', icon: '🔍' },
  { id: 8, name: 'Nearby Stores', icon: '📍' },
];

const sellDevices = [
  { id: 1, name: 'Sell Phone', icon: '📱' },
  { id: 2, name: 'Sell Laptop', icon: '💻' },
  { id: 3, name: 'Sell TV', icon: '📺' },
  { id: 4, name: 'Sell Tablet', icon: '📱' },
  { id: 5, name: 'Sell Gaming Consoles', icon: '🎮' },
  { id: 6, name: 'Sell Smartwatch', icon: '⌚' },
  { id: 7, name: 'Sell Smart Speakers', icon: '🔊' },
  { id: 8, name: 'Sell More', icon: '➕' },
];

function HomePage({ onNavigate }) {
  const [promoCode] = useState('CAMPUS20');

  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h2>Save up to 20% OFF<br />on mobile repair</h2>
          <div className="promo-code">
            <span>Use code: <strong>{promoCode}</strong></span>
          </div>
          <button className="book-repair-btn">Book Repair</button>
        </div>
        <div className="hero-image">
          <div className="hero-graphic">
            <span className="icon">📱</span>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="services-section">
        <h3>Our Services</h3>
        <div className="services-grid">
          {services.map((service) => (
            <div
              key={service.id}
              className="service-card"
              onClick={() => onNavigate('customer')}
              role="button"
              tabIndex={0}
            >
              <div className="service-icon">{service.icon}</div>
              <p>{service.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sell Your Old Device Section */}
      <section className="sell-section">
        <h3>Sell Your Old Device Now</h3>
        <div className="sell-grid">
          {sellDevices.map((device) => (
            <div
              key={device.id}
              className="sell-card"
              onClick={() => onNavigate('vendor')}
              role="button"
              tabIndex={0}
            >
              <div className="sell-icon">{device.icon}</div>
              <p>{device.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <h3>Why Choose Us?</h3>
        <div className="about-cards">
          <div className="about-card">
            <div className="about-icon">✓</div>
            <h4>Best Prices</h4>
            <p>Get the best deals on phones, gadgets, and accessories</p>
          </div>
          <div className="about-card">
            <div className="about-icon">🚚</div>
            <h4>Fast Delivery</h4>
            <p>Quick and reliable shipping to your doorstep</p>
          </div>
          <div className="about-card">
            <div className="about-icon">🛡️</div>
            <h4>Trusted & Secure</h4>
            <p>100% authentic products with seller guarantee</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
