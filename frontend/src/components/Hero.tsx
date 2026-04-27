import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-overlay" />
      <div className="container hero-inner">
        <div className="hero-content">
          <span className="hero-label">INDIA'S HEALTHCARE MEDIA PLATFORM</span>
          <h1>Building Trusted<br />Indian Healthcare<br />Brands.</h1>
          <p>
            We elevate the professional legacy of India's doctors and hospitals
            through media, recognition, and strategic visibility.
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="hero-btn-primary">Initiate Partnership →</Link>
            <Link to="/about" className="hero-btn-ghost">Learn About Us</Link>
          </div>
        </div>

        {/* Floating stat cards */}
        <div className="hero-cards">
          <div className="hero-stat-card">
            <span className="hero-stat-num">5,000+</span>
            <span className="hero-stat-label">Network Members</span>
          </div>
          <div className="hero-stat-card hero-stat-card--accent">
            <span className="hero-stat-num">12+</span>
            <span className="hero-stat-label">Years of Excellence</span>
          </div>
          <div className="hero-stat-card">
            <span className="hero-stat-num">340+</span>
            <span className="hero-stat-label">Physicians Honoured</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll">
        <div className="hero-scroll-line" />
        <span>SCROLL</span>
      </div>
    </section>
  );
};

export default Hero;
