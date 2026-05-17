import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">

      {/* ── Main Footer Body ─────────────────────────────────── */}
      <div className="footer-body">
        <div className="footer-container">

          {/* Brand Column */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo-link">
              <div className="footer-logo-text-stack">
                <span className="footer-logo-text-top">WHITE COAT</span>
                <span className="footer-logo-text-bottom">Stories</span>
              </div>
            </Link>
            <p className="footer-tagline">
              India's foremost intellectual platform for healthcare professionals —
              advancing clinical authority, institutional excellence, and the medical narrative.
            </p>
            <div className="footer-social">
              <a href="#" className="footer-social-link" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
              <a href="#" className="footer-social-link" aria-label="Twitter/X">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" className="footer-social-link" aria-label="YouTube">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
                  <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#1e2f6e"/>
                </svg>
              </a>
              <a href="#" className="footer-social-link" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="footer-col">
            <h4 className="footer-col-title">Platform</h4>
            <ul className="footer-col-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/podcast">Podcast</Link></li>
              <li><Link to="/journal">Journal</Link></li>
              <li><Link to="/awards">Awards</Link></li>
              <li><Link to="/about">About</Link></li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="footer-col">
            <h4 className="footer-col-title">Services</h4>
            <ul className="footer-col-links">
              <li><Link to="/branding">Physician Branding</Link></li>
              <li><Link to="/branding/institutional">Institutional Branding</Link></li>
              <li><Link to="/awards/events">Symposia & Events</Link></li>
              <li><Link to="/contact">Editorial Submissions</Link></li>
              <li><Link to="/contact">Media Kit</Link></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="footer-col footer-col--newsletter">
            <h4 className="footer-col-title">Stay Informed</h4>
            <p className="footer-newsletter-desc">
              Receive curated insights from India's leading medical minds. No noise — only substance.
            </p>
            <form className="footer-newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your institutional email"
                className="footer-newsletter-input"
              />
              <button type="submit" className="footer-newsletter-btn">
                Subscribe
              </button>
            </form>
            <p className="footer-newsletter-note">
              Trusted by 12,000+ healthcare professionals across India.
            </p>
          </div>

        </div>
      </div>

      {/* ── Footer Bottom Bar ────────────────────────────────── */}
      <div className="footer-bottom">
        <div className="footer-container footer-bottom-inner">
          <p className="footer-copyright">
            © 2024 White Coat Network. Advancing the Indian Medical Narrative.
          </p>
          <div className="footer-legal-links">
            <a href="#">Ethics Policy</a>
            <a href="#">Editorial Board</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
