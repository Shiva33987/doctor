import React from 'react';
import { Link } from 'react-router-dom';
import { Mic, ArrowRight, CheckCircle2 } from 'lucide-react';
import './PodcastCTA.css';

const perks = [
  'Reach 50,000+ monthly listeners',
  'Professional audio production included',
  'Distributed across all major platforms',
  'Promoted to our 5,000+ member network',
];

const PodcastCTA = () => {
  return (
    <section className="pcta-section">
      <div className="pcta-bg" />
      <div className="container pcta-inner">

        {/* Left */}
        <div className="pcta-content">
          <div className="pcta-icon">
            <Mic size={28} />
          </div>
          <span className="pcta-label">BE A GUEST</span>
          <h2>Lend Your Voice<br />to the Network.</h2>
          <p>
            We are continually seeking distinguished practitioners and visionary
            administrators to share their insights. Join our roster of esteemed
            guests and reach India's most engaged medical audience.
          </p>
          <div className="pcta-actions">
            <Link to="/contact" className="pcta-btn-primary">
              Apply to Be a Guest <ArrowRight size={15} />
            </Link>
            <a href="#" className="pcta-btn-ghost">Download Media Kit</a>
          </div>
        </div>

        {/* Right — Perks */}
        <div className="pcta-perks">
          <p className="pcta-perks-title">WHAT YOU GET</p>
          <div className="pcta-perks-list">
            {perks.map((perk, i) => (
              <div className="pcta-perk-item" key={i}>
                <CheckCircle2 size={18} className="pcta-perk-icon" />
                <span>{perk}</span>
              </div>
            ))}
          </div>
          <div className="pcta-social-proof">
            <div className="pcta-avatars">
              {[
                'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&crop=faces&q=80&w=60&h=60',
                'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&crop=faces&q=80&w=60&h=60',
                'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&crop=faces&q=80&w=60&h=60',
              ].map((src, i) => (
                <img key={i} src={src} alt="Guest" className="pcta-avatar" style={{ zIndex: 3 - i }} />
              ))}
            </div>
            <p>Join <strong>142+ distinguished guests</strong> who have shared their expertise.</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default PodcastCTA;
