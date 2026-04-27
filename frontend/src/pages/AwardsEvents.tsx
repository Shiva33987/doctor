import React, { useState } from 'react';
import './AwardsEvents.css';

type FilterTab = 'All Events' | 'Conferences' | 'Awards';

const calendarEvents = [
  {
    day: '24',
    month: 'OCTOBER 2024',
    type: 'DEEP DIVE',
    typeIcon: '🔬',
    title: 'Integrating AI in Clinical Diagnostics',
    description:
      'A technical deep-dive into the latest peer-reviewed methodologies for implementing machine learning in radiology and pathology workflows.',
    location: 'Boston, MA',
    action: 'Details',
    category: 'Conferences',
  },
  {
    day: '15',
    month: 'NOVEMBER 2024',
    type: 'NETWORKING',
    typeIcon: '🤝',
    title: 'Chief Medical Officer Roundtable',
    description:
      'An exclusive, invite-only dinner for CMOs discussing strategy, institutional authority, and navigating the modern healthcare media landscape.',
    location: 'New York, NY',
    action: 'Request Invite',
    category: 'Awards',
  },
  {
    day: '03',
    month: 'FEBRUARY 2025',
    type: 'CONFERENCE',
    typeIcon: '🌐',
    title: 'Global Summit on Medical Publishing',
    description:
      'The premier international gathering for editors, researchers, and academic publishers defining the future of intellectual authority in medicine.',
    location: 'London, UK',
    action: 'Details',
    category: 'Conferences',
  },
];

const AwardsEvents = () => {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All Events');

  const filtered = calendarEvents.filter(
    (e) => activeFilter === 'All Events' || e.category === activeFilter,
  );

  return (
    <div className="aevents-page">

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="aevents-hero">
        <div className="container aevents-hero-grid">
          <div className="aevents-hero-text">
            <span className="aevents-label">2024–2025 PROGRAMMING</span>
            <h1>Symposia &amp; Awards Events</h1>
            <p>
              Curated gatherings for intellectual exchange, clinical innovation, and the
              recognition of exceptional authority in healthcare media and practice.
            </p>
          </div>
          <div className="aevents-hero-image">
            <img
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=700"
              alt="Digital network visualization"
            />
          </div>
        </div>
      </section>

      {/* ── Featured Gatherings ───────────────────────────────── */}
      <section className="aevents-featured">
        <div className="container">
          <h2 className="aevents-section-title">Featured Gatherings</h2>
          <div className="aevents-featured-grid">
            <div className="aevents-main-card">
              <img
                src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800"
                alt="Annual Clinical Authority Excellence Awards"
              />
              <div className="aevents-main-card-overlay">
                <div className="aevents-main-card-tags">
                  <span className="aevents-tag">Awards Gala</span>
                  <span className="aevents-tag">📍 Chicago, IL</span>
                </div>
                <h3>The Annual Clinical Authority Excellence Awards</h3>
                <p>Recognising pioneering voices in peer-reviewed medical literature and institutional leadership.</p>
              </div>
            </div>

            <div className="aevents-side-cards">
              <div className="aevents-side-card">
                <span className="aevents-side-label">EXECUTIVE SUMMIT</span>
                <h4>Future of Digital Health Journals</h4>
                <p>A closed-door session for editorial boards and healthcare CEOs.</p>
                <div className="aevents-side-footer">
                  <span className="aevents-date">Nov 12–14, 2024</span>
                  <a href="#" className="aevents-arrow" aria-label="View event">→</a>
                </div>
              </div>
              <div className="aevents-side-card">
                <span className="aevents-side-label">NETWORKING</span>
                <h4>Specialty Peer Review Mixer</h4>
                <p>Connect with leading authors and reviewers in Oncology and Neurology.</p>
                <div className="aevents-side-footer">
                  <span className="aevents-date">Jan 09, 2025</span>
                  <a href="#" className="aevents-arrow" aria-label="View event">→</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Academic & Clinical Calendar ──────────────────────── */}
      <section className="aevents-calendar">
        <div className="container">
          <div className="aevents-calendar-header">
            <h2 className="aevents-section-title">Academic &amp; Clinical Calendar</h2>
            <div className="aevents-filters">
              {(['All Events', 'Conferences', 'Awards'] as FilterTab[]).map((tab) => (
                <button
                  key={tab}
                  className={`aevents-filter-btn${activeFilter === tab ? ' active' : ''}`}
                  onClick={() => setActiveFilter(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="aevents-calendar-list">
            {filtered.map((event, i) => (
              <div className="aevents-calendar-row" key={i}>
                <div className="aevents-cal-date">
                  <span className="aevents-cal-day">{event.day}</span>
                  <span className="aevents-cal-month">{event.month}</span>
                </div>
                <div className="aevents-cal-content">
                  <span className="aevents-cal-type">{event.typeIcon} {event.type}</span>
                  <h4 className="aevents-cal-title">{event.title}</h4>
                  <p className="aevents-cal-desc">{event.description}</p>
                </div>
                <div className="aevents-cal-meta">
                  <span className="aevents-cal-location">📍 {event.location}</span>
                  <button className="aevents-cal-action">{event.action}</button>
                </div>
              </div>
            ))}
          </div>

          <div className="aevents-load-more">
            <button className="aevents-load-btn">Load More Events</button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default AwardsEvents;
