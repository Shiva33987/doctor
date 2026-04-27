import React from 'react';
import './Branding.css';
import { Link } from 'react-router-dom';
import { Building2, Shield, Mic, TrendingUp, CheckCircle2, ArrowRight } from 'lucide-react';

const pillars = [
  {
    number: '01',
    icon: <Building2 size={22} />,
    title: 'Authority Building',
    desc: 'Position yourself as the definitive voice in your specialty. Transform complex clinical experience into peer-reviewed thought leadership that commands respect across the medical community.',
  },
  {
    number: '02',
    icon: <Shield size={22} />,
    title: 'Patient Trust',
    desc: 'In an information-dense landscape, patients seek clarity and reassurance. A refined digital presence pre-establishes trust before the first consultation, enhancing adherence and outcomes.',
  },
  {
    number: '03',
    icon: <Mic size={22} />,
    title: 'Media Presence',
    desc: 'Establish your visibility beyond the clinic. Become the sought-after expert for medical commentary, amplifying your impact on public health discourse and professional networking.',
  },
  {
    number: '04',
    icon: <TrendingUp size={22} />,
    title: 'Practice Growth',
    desc: 'A strong personal brand directly translates to referral growth, speaking invitations, and advisory board positions that elevate your career trajectory.',
  },
];

const outcomes = [
  'Peer-reviewed editorial support',
  'Dedicated media placement strategy',
  'Access to 5,000+ verified professionals',
  'Priority placement at WCN events',
  'Quarterly brand performance review',
  'National advisory board introductions',
];

const stats = [
  { value: '300%', label: 'Avg. Media Growth' },
  { value: '5,000+', label: 'Network Members' },
  { value: '92%', label: 'Referral Increase' },
  { value: '48hrs', label: 'Onboarding Time' },
];

const Branding = () => {
  return (
    <div className="branding-page">

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="branding-hero">
        <div className="branding-hero-bg" />
        <div className="container branding-hero-inner">
          <div className="branding-hero-content">
            <span className="branding-label">PROFESSIONAL LEGACY</span>
            <h1>Why Doctors<br />Need Branding.</h1>
            <p>
              In an era of commoditised healthcare, clinical excellence is expected but
              rarely recognised. Building a distinct professional identity is the definitive
              step toward establishing intellectual authority and controlling your medical narrative.
            </p>
            <div className="branding-hero-actions">
              <button className="btn-dark">Join Network →</button>
              <a href="#pillars" className="branding-hero-link">Explore Benefits ↓</a>
            </div>
          </div>
          <div className="branding-hero-visual">
            <div className="branding-hero-img-wrap">
              <img
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&crop=top&q=80&w=700&h=560"
                alt="Indian doctor"
              />
              <div className="branding-hero-img-overlay" />
            </div>
            <div className="branding-hero-quote-card">
              <p>"Your reputation is your most critical clinical asset."</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ─────────────────────────────────────────── */}
      <section className="branding-stats">
        <div className="container branding-stats-grid">
          {stats.map((s) => (
            <div className="branding-stat" key={s.label}>
              <span className="branding-stat-value">{s.value}</span>
              <span className="branding-stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Pillars ───────────────────────────────────────────── */}
      <section className="branding-pillars" id="pillars">
        <div className="container">
          <div className="branding-section-header">
            <span className="branding-label">WHAT WE BUILD</span>
            <h2>The Architecture of Influence</h2>
            <p>Strategic branding transcends marketing. It is the deliberate cultivation of your professional footprint across India's medical landscape.</p>
          </div>
          <div className="branding-pillars-grid">
            {pillars.map((p) => (
              <div className="branding-pillar-card" key={p.number}>
                <div className="branding-pillar-top">
                  <span className="branding-pillar-num">{p.number}</span>
                  <div className="branding-pillar-icon">{p.icon}</div>
                </div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA + Outcomes — Unified Section ──────────────────── */}
      <section className="branding-cta-outcomes">
        <div className="branding-hero-bg" />
        <div className="container">

          {/* CTA Block */}
          <div className="branding-cta-inner">
            <span className="branding-label">GET STARTED</span>
            <h2>Define Your Legacy Today.</h2>
            <p>
              Join an exclusive network of physicians dedicated to elevating their professional
              authority. Space is limited to ensure dedicated editorial focus for each member.
            </p>
            <button className="branding-cta-btn">Join Network →</button>
            <p className="branding-cta-note">
              APPLICATION REQUIRES PEER REVIEW · MINIMUM 5 YEARS SPECIALISATION
            </p>
          </div>

          {/* Divider */}
          <div className="branding-cta-divider" />

          {/* Outcomes Block */}
          <div className="branding-outcomes-grid">
            <div className="branding-outcomes-left">
              <span className="branding-label branding-label--light">MEMBERSHIP BENEFITS</span>
              <h2>What You Gain as a Member</h2>
              <p>
                Every membership is bespoke. We work closely with you to define measurable
                goals and deliver consistent, high-impact results across India's healthcare
                media landscape.
              </p>
              <Link to="/contact" className="branding-outcomes-cta">
                Apply for Membership →
              </Link>
            </div>
            <div className="branding-outcomes-right">
              {outcomes.map((item, i) => (
                <div className="branding-outcome-item" key={i}>
                  <CheckCircle2 size={18} className="branding-outcome-icon" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ── Testimonial ───────────────────────────────────────── */}
      <section className="branding-testimonial">
        <div className="container branding-testimonial-inner">
          <div className="branding-testimonial-img">
            <img
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&crop=top&q=80&w=500&h=600"
              alt="Dr. Priya Nair"
            />
            <div className="branding-testimonial-img-overlay" />
            <div className="branding-testimonial-badge">
              <span className="branding-badge-dot" />
              <div>
                <strong>Verified Legacy Member</strong>
                <span>Since 2021</span>
              </div>
            </div>
          </div>
          <div className="branding-testimonial-content">
            <span className="branding-label">SUCCESS STORY</span>
            <div className="branding-quote-mark">"</div>
            <blockquote>
              Before taking control of my brand, my expertise was confined to my hospital's
              walls. Establishing a deliberate professional identity didn't just bring me more
              patients — it brought me the right patients, and opened doors to national
              advisory boards.
            </blockquote>
            <div className="branding-testimonial-author">
              <strong>Dr. Priya Nair, MD, FACS</strong>
              <span>Chief of Cardiothoracic Surgery, Apollo Health System</span>
            </div>
            <div className="branding-testimonial-stats">
              <div className="branding-t-stat">
                <strong>+300%</strong>
                <span>Media Placements</span>
              </div>
              <div className="branding-t-stat">
                <strong>+180%</strong>
                <span>Practice Growth</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Institutional CTA ─────────────────────────────────── */}
      <section className="branding-inst-banner">
        <div className="container branding-inst-inner">
          <div>
            <span className="branding-label branding-label--light">FOR HOSPITALS</span>
            <h2>Looking for Institutional Branding?</h2>
            <p>We offer bespoke visibility and positioning strategies for India's leading hospitals and health systems.</p>
          </div>
          <Link to="/branding/institutional" className="branding-inst-btn">
            Explore Institutional Solutions <ArrowRight size={16} />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Branding;
