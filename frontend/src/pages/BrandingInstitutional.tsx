import React, { useState } from 'react';
import './BrandingInstitutional.css';
import { Building2, Eye, FileText, Trophy, ArrowRight, CheckCircle2 } from 'lucide-react';

const pillars = [
  {
    number: '01',
    icon: <Building2 size={22} />,
    title: 'Institutional Branding & Positioning',
    desc: 'Move beyond traditional marketing. We develop sophisticated brand architectures that communicate clinical excellence, academic rigour, and visionary leadership to peers and the public.',
  },
  {
    number: '02',
    icon: <Eye size={22} />,
    title: 'Visibility Strategies',
    desc: 'Targeted exposure across elite healthcare networks. We ensure your key achievements and clinical milestones reach the right executives and practitioners across India.',
  },
  {
    number: '03',
    icon: <FileText size={22} />,
    title: 'Content & Media',
    desc: 'Peer-reviewed publications, executive interviews, and high-impact whitepapers shared on our premium network to establish your institution as a thought leader.',
  },
  {
    number: '04',
    icon: <Trophy size={22} />,
    title: 'Sponsorship Opportunities',
    desc: 'Align your institution with our prestigious events, award ceremonies, and leading medical journals. Gain direct access to our network of healthcare leaders.',
  },
];

const outcomes = [
  'Increased referral network reach across India',
  'Elevated perception among peer institutions',
  'Consistent media presence in top healthcare publications',
  'Direct access to 5,000+ verified medical professionals',
  'Dedicated editorial team for content strategy',
  'Priority placement in White Coat Network events',
];

const partners = [
  { name: 'Apollo Hospitals', type: 'PLATINUM PARTNER' },
  { name: 'Fortis Healthcare', type: 'GOLD PARTNER' },
  { name: 'AIIMS New Delhi', type: 'ACADEMIC PARTNER' },
  { name: 'Manipal Hospitals', type: 'PLATINUM PARTNER' },
];

const BrandingInstitutional = () => {
  const [form, setForm] = useState({ institution: '', name: '', email: '', role: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="binst-page">

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="binst-hero">
        <div className="binst-hero-bg" />
        <div className="container binst-hero-inner">
          <div className="binst-hero-content">
            <span className="binst-label">INSTITUTIONAL SOLUTIONS</span>
            <h1>Command the<br />Medical Narrative.</h1>
            <p>
              Strategic positioning and premium visibility for India's leading hospitals.
              Establish unparalleled trust and intellectual authority in a crowded healthcare landscape.
            </p>
            <div className="binst-hero-actions">
              <button className="btn-dark">Partner With Us →</button>
              <a href="#pillars" className="binst-hero-link">Explore Services ↓</a>
            </div>
          </div>
          <div className="binst-hero-visual">
            <div className="binst-hero-img-wrap">
              <img
                src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=700&h=560"
                alt="Modern hospital"
              />
              <div className="binst-hero-img-overlay" />
            </div>
            <div className="binst-hero-stat-card">
              <span className="binst-stat-num">98%</span>
              <span className="binst-stat-text">Partner Satisfaction Rate</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Partners Strip ────────────────────────────────────── */}
      <section className="binst-partners">
        <div className="container">
          <p className="binst-partners-label">TRUSTED BY INDIA'S LEADING INSTITUTIONS</p>
          <div className="binst-partners-grid">
            {partners.map((p) => (
              <div className="binst-partner-item" key={p.name}>
                <span className="binst-partner-name">{p.name}</span>
                <span className="binst-partner-type">{p.type}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pillars ───────────────────────────────────────────── */}
      <section className="binst-pillars" id="pillars">
        <div className="container">
          <div className="binst-section-header">
            <span className="binst-label">WHAT WE DO</span>
            <h2>Strategic Focus Areas</h2>
            <p>Our Journal-First philosophy ensures your institution is represented with the rigour and respect it commands.</p>
          </div>
          <div className="binst-pillars-grid">
            {pillars.map((p) => (
              <div className="binst-pillar-card" key={p.number}>
                <div className="binst-pillar-top">
                  <span className="binst-pillar-num">{p.number}</span>
                  <div className="binst-pillar-icon">{p.icon}</div>
                </div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <a href="#partnership" className="binst-pillar-link">
                  Learn More <ArrowRight size={13} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Outcomes ──────────────────────────────────────────── */}
      <section className="binst-outcomes">
        <div className="container binst-outcomes-grid">
          <div className="binst-outcomes-left">
            <span className="binst-label binst-label--light">OUTCOMES</span>
            <h2>What Your Institution Gains</h2>
            <p>
              Every partnership is bespoke. We work closely with your executive team to
              define measurable goals and deliver consistent, high-impact results across
              India's healthcare media landscape.
            </p>
            <a href="#partnership" className="binst-outcomes-cta">
              Start a Conversation →
            </a>
          </div>
          <div className="binst-outcomes-right">
            {outcomes.map((item, i) => (
              <div className="binst-outcome-item" key={i}>
                <CheckCircle2 size={18} className="binst-outcome-icon" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonial ───────────────────────────────────────── */}
      <section className="binst-testimonial">
        <div className="container binst-testimonial-inner">
          <div className="binst-testimonial-img">
            <img
              src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&crop=top&q=80&w=500&h=600"
              alt="Chief Medical Officer"
            />
            <div className="binst-testimonial-img-overlay" />
            <div className="binst-testimonial-img-label">VERIFIED PARTNER</div>
          </div>
          <div className="binst-testimonial-content">
            <div className="binst-testimonial-quote-mark">"</div>
            <blockquote>
              In the modern healthcare landscape, clinical excellence must be paired with
              undeniable institutional visibility. White Coat Network provides the platform
              for that authority — and the results speak for themselves.
            </blockquote>
            <div className="binst-testimonial-author">
              <strong>Dr. Rajiv Menon, MD</strong>
              <span>Chief Medical Officer, Apollo Hospitals Group</span>
            </div>
            <div className="binst-testimonial-stats">
              <div className="binst-t-stat">
                <strong>+240%</strong>
                <span>Media Reach</span>
              </div>
              <div className="binst-t-stat">
                <strong>+180%</strong>
                <span>Referral Growth</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Partnership Form ──────────────────────────────────── */}
      <section className="binst-form-section" id="partnership">
        <div className="container binst-form-grid">
          <div className="binst-form-left">
            <span className="binst-label">GET STARTED</span>
            <h2>Secure Your Institutional Legacy.</h2>
            <p>
              Connect with our executive team to discuss bespoke branding, visibility, and
              sponsorship strategies tailored to your hospital's strategic goals.
            </p>
            <div className="binst-form-trust">
              <div className="binst-trust-item">
                <CheckCircle2 size={15} />
                <span>Response within 24 hours</span>
              </div>
              <div className="binst-trust-item">
                <CheckCircle2 size={15} />
                <span>Bespoke strategy session included</span>
              </div>
              <div className="binst-trust-item">
                <CheckCircle2 size={15} />
                <span>No commitment required</span>
              </div>
            </div>
          </div>

          <form className="binst-form" onSubmit={handleSubmit} noValidate>
            <div className="binst-form-row">
              <div className="binst-field">
                <label htmlFor="institution">INSTITUTION NAME</label>
                <input id="institution" name="institution" type="text"
                  placeholder="e.g. Apollo Medical Center"
                  value={form.institution} onChange={handleChange} />
              </div>
              <div className="binst-field">
                <label htmlFor="name">YOUR NAME</label>
                <input id="name" name="name" type="text"
                  placeholder="Dr. Rajiv Menon"
                  value={form.name} onChange={handleChange} />
              </div>
            </div>
            <div className="binst-form-row">
              <div className="binst-field">
                <label htmlFor="email">EXECUTIVE EMAIL</label>
                <input id="email" name="email" type="email"
                  placeholder="director@hospital.org"
                  value={form.email} onChange={handleChange} />
              </div>
              <div className="binst-field">
                <label htmlFor="role">YOUR ROLE</label>
                <input id="role" name="role" type="text"
                  placeholder="Chief Medical Officer"
                  value={form.role} onChange={handleChange} />
              </div>
            </div>
            <button type="submit" className="binst-submit-btn">
              Initiate Partnership →
            </button>
          </form>
        </div>
      </section>

    </div>
  );
};

export default BrandingInstitutional;
