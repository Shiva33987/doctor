import React from 'react';
import { Link } from 'react-router-dom';
import './CTA.css';

const cards = [
  { icon: '🏆', title: 'Awards Programme', desc: 'Annual recognition for excellence' },
  { icon: '🎙️', title: 'Podcast Platform', desc: 'Reach 50,000+ listeners' },
  { icon: '📖', title: 'Clinical Journal', desc: 'Peer-reviewed publications' },
  { icon: '✨', title: 'Branding Services', desc: 'Strategic professional identity' },
];

const CTA = () => {
  return (
    <section className="cta">
      <div className="cta-bg" />
      <div className="container cta-inner">

        {/* Centered heading block */}
        <div className="cta-content">
          <span className="cta-label">JOIN THE NETWORK</span>
          <h2>Elevate Your Medical Legacy.</h2>
          <p>
            Join India's most prestigious network of healthcare leaders and shape
            the narrative of modern medicine. Space is limited to ensure dedicated
            focus for each member.
          </p>
          <div className="cta-actions">
            <Link to="/contact" className="cta-btn-primary">Begin Consultation →</Link>
            <Link to="/about" className="cta-btn-ghost">Learn More</Link>
          </div>
          <p className="cta-note">
            APPLICATION REQUIRES PEER REVIEW · MINIMUM 5 YEARS SPECIALISATION
          </p>
        </div>

        {/* 4 cards row */}
        <div className="cta-visual">
          {cards.map((c) => (
            <div className="cta-card" key={c.title}>
              <div className="cta-card-icon">{c.icon}</div>
              <div>
                <strong>{c.title}</strong>
                <span>{c.desc}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CTA;
