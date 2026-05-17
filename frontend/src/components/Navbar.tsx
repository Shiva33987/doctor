import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="navbar-redesign">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <div className="logo-text-stack">
            <span className="logo-text-top">WHITE COAT</span>
            <span className="logo-text-bottom">Stories</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="navbar-menu">
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
            Home
          </Link>

          {/* Branding Dropdown */}
          <div 
            className="nav-dropdown"
            onMouseEnter={() => setActiveDropdown('branding')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button 
              className={`nav-link dropdown-trigger ${location.pathname.startsWith('/branding') ? 'active' : ''}`}
              onClick={() => navigate('/branding')}
            >
              Branding
              <ChevronDown size={16} className="dropdown-icon" />
            </button>
            
            {activeDropdown === 'branding' && (
              <div className="dropdown-menu" onClick={(e) => e.stopPropagation()}>
                <div className="dropdown-header">
                  <h4>Branding Services</h4>
                  <p>Build your professional authority</p>
                </div>
                <div className="dropdown-items">
                  <Link 
                    to="/branding" 
                    className="dropdown-item"
                    onClick={() => setActiveDropdown(null)}
                  >
                    <div className="dropdown-item-icon">🎯</div>
                    <div className="dropdown-item-content">
                      <h5>Branding Overview</h5>
                      <p>Comprehensive branding services for healthcare professionals</p>
                    </div>
                  </Link>
                  <Link 
                    to="/branding/institutional" 
                    className="dropdown-item"
                    onClick={() => setActiveDropdown(null)}
                  >
                    <div className="dropdown-item-icon">🏛️</div>
                    <div className="dropdown-item-content">
                      <h5>Institutional Branding</h5>
                      <p>Strategic positioning for healthcare institutions</p>
                    </div>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link to="/podcast" className={`nav-link ${isActive('/podcast') ? 'active' : ''}`}>
            Podcast
          </Link>

          {/* Awards Dropdown */}
          <div 
            className="nav-dropdown"
            onMouseEnter={() => setActiveDropdown('awards')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button 
              className={`nav-link dropdown-trigger ${location.pathname.startsWith('/awards') ? 'active' : ''}`}
              onClick={() => navigate('/awards')}
            >
              Awards
              <ChevronDown size={16} className="dropdown-icon" />
            </button>
            
            {activeDropdown === 'awards' && (
              <div className="dropdown-menu" onClick={(e) => e.stopPropagation()}>
                <div className="dropdown-header">
                  <h4>Awards & Recognition</h4>
                  <p>Celebrate excellence in healthcare</p>
                </div>
                <div className="dropdown-items">
                  <Link 
                    to="/awards" 
                    className="dropdown-item"
                    onClick={() => setActiveDropdown(null)}
                  >
                    <div className="dropdown-item-icon">🏆</div>
                    <div className="dropdown-item-content">
                      <h5>Awards Overview</h5>
                      <p>Recognizing outstanding healthcare professionals</p>
                    </div>
                  </Link>
                  <Link 
                    to="/awards/events" 
                    className="dropdown-item"
                    onClick={() => setActiveDropdown(null)}
                  >
                    <div className="dropdown-item-icon">✨</div>
                    <div className="dropdown-item-content">
                      <h5>Symposia & Awards Events</h5>
                      <p>Curated gatherings for intellectual exchange</p>
                    </div>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link to="/journal" className={`nav-link ${isActive('/journal') ? 'active' : ''}`}>
            Journal
          </Link>

          <Link to="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`}>
            About
          </Link>
        </div>

        {/* CTA Button */}
        <Link to="/contact" className="navbar-cta">
          Contact Us
        </Link>

        {/* Mobile Menu Toggle */}
        <button 
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu">
          <Link to="/" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>
            Home
          </Link>
          <Link to="/branding" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>
            Branding
          </Link>
          <Link to="/branding/institutional" className="mobile-link mobile-link-sub" onClick={() => setMobileMenuOpen(false)}>
            Institutional Branding
          </Link>
          <Link to="/podcast" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>
            Podcast
          </Link>
          <Link to="/awards" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>
            Awards
          </Link>
          <Link to="/awards/events" className="mobile-link mobile-link-sub" onClick={() => setMobileMenuOpen(false)}>
            Symposia & Awards Events
          </Link>
          <Link to="/journal" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>
            Journal
          </Link>
          <Link to="/about" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>
            About
          </Link>
          <Link to="/contact" className="mobile-link mobile-link-cta" onClick={() => setMobileMenuOpen(false)}>
            Contact Us
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
