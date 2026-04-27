import React from 'react';
import './BrandingServices.css';
import { User, Plus, Globe, Megaphone } from 'lucide-react';

const BrandingServices = () => {
  return (
    <section className="branding-services">
      <div className="container">
        <div className="services-header">
          <h2>Comprehensive Branding Services</h2>
          <p>
            Tailored strategies designed for distinct medical entities, ensuring precision
            in messaging and impact in delivery.
          </p>
        </div>

        <div className="services-grid">
          {/* Card 1 */}
          <div className="service-card">
            <User className="service-icon" />
            <h3>Personal Branding for Doctors</h3>
            <p>
              Transition from a practitioner to a recognised thought leader. We build a
              cohesive digital identity that highlights your clinical excellence, research
              contributions, and patient care philosophy.
            </p>
            <ul className="service-list">
              <li>Executive Biography &amp; Portraiture</li>
              <li>Academic Achievement Showcasing</li>
              <li>Patient Trust Cultivation</li>
            </ul>
          </div>

          {/* Card 2 */}
          <div className="service-card">
            <Plus className="service-icon" />
            <h3>Hospital Branding Solutions</h3>
            <p>
              Elevate institutional prestige. We craft narratives that communicate
              cutting-edge technology, exceptional patient outcomes, and a culture of
              clinical excellence to attract top talent and discerning patients.
            </p>
          </div>

          {/* Card 3 */}
          <div className="service-card">
            <Globe className="service-icon" />
            <h3>Digital Presence &amp; Visibility</h3>
            <p>
              Dominate search results and social platforms with verified, authoritative
              medical content. Strategic SEO and rigorous social curation designed for
              healthcare professionals.
            </p>
          </div>

          {/* Card 4 — dark */}
          <div className="service-card dark">
            <Megaphone className="service-icon gold" />
            <h3>Media Features &amp; Authority Building</h3>
            <p>
              Secure placements in top-tier medical journals and mainstream health
              publications. We position you as the definitive voice in your specialty,
              sought after by media and peers alike.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandingServices;
