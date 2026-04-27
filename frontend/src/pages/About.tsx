import React from 'react';
import './About.css';
import { BookOpen, Mic, Award, Users } from 'lucide-react';

const boardMembers = [
  {
    name: 'Dr. Arjun Mehta',
    credentials: 'MD, PhD',
    role: 'Chief Medical Officer',
    bio: 'Former Head of Cardiovascular Surgery at AIIMS New Delhi. Lead author on over 40 peer-reviewed papers on advanced thoracic protocols.',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&crop=top&q=80&w=500&h=600',
  },
  {
    name: 'Dr. Priya Nair',
    credentials: 'FACS',
    role: 'Chair of Surgical Innovation',
    bio: 'Pioneer in minimally invasive neurosurgery at Manipal University. Recipient of the Indian Medical Council Excellence Award 2022.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&crop=top&q=80&w=500&h=600',
  },
  {
    name: 'Dr. Rohan Sharma',
    credentials: 'FACP',
    role: 'Editorial Director',
    bio: 'Professor of Internal Medicine at Tata Medical Institute. Serves on the editorial board of three major Indian medical journals.',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&crop=top&q=80&w=500&h=600',
  },
];

const pillars = [
  {
    icon: <BookOpen size={22} />,
    title: 'Editorial Integrity',
    desc: 'Every article undergoes rigorous peer review by our clinical advisory board before publication.',
  },
  {
    icon: <Mic size={22} />,
    title: 'Authentic Voices',
    desc: 'We amplify only board-certified physicians and verified institutional leaders.',
  },
  {
    icon: <Award size={22} />,
    title: 'Clinical Precision',
    desc: 'We reject sensationalism in favour of clarity, accuracy, and nuanced medical discourse.',
  },
  {
    icon: <Users size={22} />,
    title: 'Community First',
    desc: 'Built by doctors, for doctors — a trusted network across India\'s medical community.',
  },
];

const stats = [
  { value: '12+', label: 'Years of Operation' },
  { value: '5,000+', label: 'Network Members' },
  { value: '240+', label: 'Articles Published' },
  { value: '28', label: 'Cities Represented' },
];

const About = () => {
  return (
    <div className="about-page">

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="about-hero">
        <div className="about-hero-bg" />
        <div className="container about-hero-inner">
          <div className="about-hero-content">
            <span className="about-label">WHO WE ARE</span>
            <h1>Elevating the Voices of Clinical Excellence.</h1>
            <p>
              We sit at the intersection of academic prestige and modern media. Our platform
              is dedicated to curating and amplifying the intellectual authority of India's
              leading medical professionals.
            </p>
            <div className="about-hero-actions">
              <button className="btn-dark">Join the Network</button>
              <a href="#board" className="about-hero-link">Meet the Board →</a>
            </div>
          </div>
          <div className="about-hero-image">
            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=700&h=560"
              alt="White Coat Network"
            />
            <div className="about-hero-img-overlay" />
            <div className="about-hero-img-badge">
              <span className="about-hero-badge-num">12+</span>
              <span className="about-hero-badge-text">Years of Excellence</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────────── */}
      <section className="about-stats">
        <div className="container about-stats-grid">
          {stats.map((s) => (
            <div className="about-stat" key={s.label}>
              <span className="about-stat-value">{s.value}</span>
              <span className="about-stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Mission & Vision ──────────────────────────────────── */}
      <section className="about-mission">
        <div className="container about-mission-grid">
          <div className="about-mission-left">
            <span className="about-label">OUR PURPOSE</span>
            <h2>Mission &amp; Vision</h2>
            <p>Two guiding principles that define everything we build and publish.</p>
          </div>
          <div className="about-mission-right">
            <div className="about-mission-block">
              <div className="about-mission-block-num">01</div>
              <span className="about-block-label">THE VISION</span>
              <p>
                To establish a definitive, peer-respected digital space where clinical expertise
                is not just shared, but codified. We envision a healthcare media landscape where
                rigorous scientific discourse meets modern narrative — ensuring the highest
                standards of medical knowledge shape the future of practice in India.
              </p>
            </div>
            <div className="about-mission-block">
              <div className="about-mission-block-num">02</div>
              <span className="about-block-label">THE MISSION</span>
              <p>
                To bridge the gap between academic journals and contemporary media. We provide
                a highly curated platform for board-certified physicians, leading researchers,
                and institutional leaders to publish insights, debate protocols, and establish
                intellectual authority without compromising on clinical precision.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Pillars ───────────────────────────────────────────── */}
      <section className="about-pillars">
        <div className="container">
          <div className="about-pillars-header">
            <span className="about-label">EDITORIAL INTEGRITY</span>
            <h2>The Journal-First Philosophy</h2>
            <p>Our credibility is our currency. Four principles that govern every piece of content we publish.</p>
          </div>
          <div className="about-pillars-grid">
            {pillars.map((p, i) => (
              <div className="about-pillar-card" key={i}>
                <div className="about-pillar-icon">{p.icon}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Advisory Board ────────────────────────────────────── */}
      <section className="about-board" id="board">
        <div className="container">
          <div className="about-board-header">
            <span className="about-label">LEADERSHIP</span>
            <h2>Advisory Board &amp; Jury</h2>
            <p>The intellectual foundation of our network, governed by a selected panel of distinguished practitioners and academic leaders.</p>
          </div>
          <div className="about-board-grid">
            {boardMembers.map((member, i) => (
              <div className="about-board-card" key={i}>
                <div className="about-board-img">
                  <img src={member.image} alt={member.name} />
                  <div className="about-board-img-overlay" />
                  <div className="about-board-img-info">
                    <h4>{member.name} <span>{member.credentials}</span></h4>
                    <p>{member.role}</p>
                  </div>
                </div>
                <div className="about-board-body">
                  <p>{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section className="about-cta">
        <div className="container about-cta-inner">
          <div>
            <span className="about-label">JOIN US</span>
            <h2>Become Part of the Network</h2>
            <p>Applications are reviewed by our editorial committee. Space is limited to ensure dedicated focus for each member.</p>
          </div>
          <div className="about-cta-actions">
            <button className="about-cta-btn-primary">Apply for Membership</button>
            <button className="about-cta-btn-outline">Learn More</button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
