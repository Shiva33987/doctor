import React from 'react';
import './Awards.css';
import { Link } from 'react-router-dom';

const categories = [
  {
    number: '01',
    icon: '🩺',
    title: 'Clinical Excellence',
    desc: 'Awarded to individual physicians demonstrating unparalleled diagnostic acumen and patient outcomes in complex clinical scenarios.',
  },
  {
    number: '02',
    icon: '🏛️',
    title: 'Institutional Innovation',
    desc: 'Recognizing hospitals and research centers that have implemented groundbreaking protocols advancing the standard of care globally.',
  },
  {
    number: '03',
    icon: '🔬',
    title: 'Research & Discovery',
    desc: 'Honouring scientists and clinicians whose published research has meaningfully advanced medical knowledge and patient care.',
  },
  {
    number: '04',
    icon: '🌱',
    title: 'Rising Physician',
    desc: 'Celebrating early-career doctors who have demonstrated exceptional promise, leadership, and impact within their first decade.',
  },
];

const jurors = [
  {
    name: 'Dr. Arjun Mehta',
    credentials: 'MD, PhD',
    role: 'Chief of Cardiology',
    institution: 'AIIMS New Delhi',
    img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&crop=top&q=80&w=500&h=600',
  },
  {
    name: 'Dr. Priya Nair',
    credentials: 'FACP',
    role: 'Dean of Medicine',
    institution: 'Manipal University',
    img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&crop=top&q=80&w=500&h=600',
  },
  {
    name: 'Dr. Rohan Sharma',
    credentials: 'FRCS',
    role: 'Director of Research',
    institution: 'Tata Medical Institute',
    img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&crop=top&q=80&w=500&h=600',
  },
];

const stats = [
  { value: '12+', label: 'Years of Excellence' },
  { value: '340+', label: 'Physicians Honoured' },
  { value: '48', label: 'Institutions Recognised' },
  { value: '22', label: 'Cities Represented' },
];

const Awards = () => {
  return (
    <div className="awards-page">

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="awards-hero">
        <div className="awards-hero-bg" />
        <div className="container awards-hero-inner">
          <div className="awards-hero-content">
            <span className="awards-label">ANNUAL RECOGNITION · 2024</span>
            <h1>Recognizing Excellence<br />in Indian Healthcare</h1>
            <p>
              Honouring the clinical precision, intellectual authority, and profound
              dedication of medical professionals shaping the future of medicine in India.
            </p>
            <div className="awards-hero-actions">
              <button className="btn-dark">Nominate a Peer</button>
              <Link to="/awards/events" className="awards-hero-link">
                View Events →
              </Link>
            </div>
          </div>
          <div className="awards-hero-badge">
            <div className="awards-badge-ring">
              <div className="awards-badge-inner">
                <span className="awards-badge-year">2024</span>
                <span className="awards-badge-text">AWARDS</span>
                <span className="awards-badge-sub">White Coat Network</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ─────────────────────────────────────────── */}
      <section className="awards-stats">
        <div className="container awards-stats-grid">
          {stats.map((s) => (
            <div className="awards-stat" key={s.label}>
              <span className="awards-stat-value">{s.value}</span>
              <span className="awards-stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Categories ────────────────────────────────────────── */}
      <section className="awards-categories">
        <div className="container">
          <div className="awards-section-header">
            <span className="awards-label">CATEGORIES</span>
            <h2>Award Categories</h2>
            <p>Four pillars of recognition that define excellence across the spectrum of Indian medicine.</p>
          </div>
          <div className="awards-categories-grid">
            {categories.map((cat) => (
              <div className="awards-cat-card" key={cat.number}>
                <div className="awards-cat-number">{cat.number}</div>
                <div className="awards-cat-icon">{cat.icon}</div>
                <h3>{cat.title}</h3>
                <p>{cat.desc}</p>
                <a href="#" className="awards-cat-link">View Criteria →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Jury ──────────────────────────────────────────────── */}
      <section className="awards-jury">
        <div className="container">
          <div className="awards-section-header">
            <span className="awards-label">JURY PANEL</span>
            <h2>Distinguished Evaluators</h2>
            <p>An independent board of medical authorities, academic deans, and clinical directors ensuring rigorous peer review.</p>
          </div>
          <div className="awards-jury-grid">
            {jurors.map((j) => (
              <div className="awards-jury-card" key={j.name}>
                <div className="awards-jury-img">
                  <img src={j.img} alt={j.name} />
                  <div className="awards-jury-overlay" />
                  <div className="awards-jury-info">
                    <h4>{j.name} <span>{j.credentials}</span></h4>
                    <p>{j.role}</p>
                    <span>{j.institution}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ────────────────────────────────────────── */}
      <section className="awards-cta-banner">
        <div className="container awards-cta-inner">
          <div>
            <h2>Ready to nominate a colleague?</h2>
            <p>Applications are reviewed by our editorial committee. Nominations close March 31, 2025.</p>
          </div>
          <div className="awards-cta-actions">
            <button className="awards-cta-btn-primary">Nominate Now</button>
            <Link to="/awards/events" className="awards-cta-btn-outline">View Events</Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Awards;
