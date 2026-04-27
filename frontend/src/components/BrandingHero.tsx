import React from 'react';
import './BrandingHero.css';

const BrandingHero = () => {
  return (
    <section className="branding-hero">
      <div className="container branding-hero-grid">
        <div className="branding-hero-text">
          <span className="bh-label">INTELLECTUAL AUTHORITY IN HEALTHCARE MEDIA</span>
          <h1>Elevate Your Clinical Authority &amp; Institutional Prestige.</h1>
          <p>
            We specialize in translating medical expertise into compelling, authoritative
            narratives. Establish trust, expand your visibility, and define your legacy in
            modern healthcare.
          </p>
          <div className="bh-hero-btns">
            <button className="btn-dark">Start Your Branding Journey</button>
            <button className="bh-btn-outline">View Case Studies</button>
          </div>
        </div>
        <div className="branding-hero-img">
          <img
            src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=700"
            alt="Doctor in professional setting"
          />
        </div>
      </div>
    </section>
  );
};

export default BrandingHero;
