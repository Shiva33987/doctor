import React from 'react';
import './PodcastHero.css';
import { Play, Clock, Mic } from 'lucide-react';

const platforms = [
  { name: 'Spotify', icon: '🎵' },
  { name: 'Apple Podcasts', icon: '🎙️' },
  { name: 'Google Podcasts', icon: '▶️' },
  { name: 'YouTube', icon: '📺' },
];

const PodcastHero = () => {
  return (
    <section className="ph-section">
      <div className="ph-bg" />

      {/* ── Top Hero ──────────────────────────────────────────── */}
      <div className="container ph-hero">
        <div className="ph-hero-content">
          <span className="ph-label">THE AUDIO JOURNAL</span>
          <h1>Voices of<br />Healthcare Leaders.</h1>
          <p>
            Engage with the intellectual vanguard of modern medicine. Weekly discussions
            on clinical innovation, administrative strategy, and the evolving landscape
            of patient care across India.
          </p>
          <div className="ph-hero-stats">
            <div className="ph-stat">
              <strong>142+</strong><span>Episodes</span>
            </div>
            <div className="ph-stat-divider" />
            <div className="ph-stat">
              <strong>50K+</strong><span>Monthly Listeners</span>
            </div>
            <div className="ph-stat-divider" />
            <div className="ph-stat">
              <strong>Weekly</strong><span>New Episodes</span>
            </div>
          </div>
          {/* Platform links */}
          <div className="ph-platforms">
            <span className="ph-platforms-label">AVAILABLE ON</span>
            <div className="ph-platforms-list">
              {platforms.map((p) => (
                <a key={p.name} href="#" className="ph-platform-btn">
                  <span>{p.icon}</span> {p.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Featured Episode Card */}
        <div className="ph-featured-card">
          <div className="ph-featured-img">
            <img
              src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&crop=top&q=80&w=700&h=500"
              alt="Dr. Arjun Kapoor"
            />
            <div className="ph-featured-img-overlay" />
            <div className="ph-featured-badge">
              <Mic size={12} /> FEATURED EPISODE
            </div>
            <button className="ph-play-btn">
              <Play size={22} fill="white" />
            </button>
            <div className="ph-ep-meta">
              <Clock size={11} /> EP. 142 · 45 MIN
            </div>
          </div>
          <div className="ph-featured-body">
            <h2>Navigating the Future of Genomic Medicine in Clinical Practice</h2>
            <div className="ph-guest">
              <img
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&crop=faces&q=80&w=80&h=80"
                alt="Dr. Arjun Kapoor"
              />
              <div>
                <strong>Dr. Arjun Kapoor, MD, PhD</strong>
                <span>Chief of Genetics, Apollo Medical Center</span>
              </div>
            </div>
            <div className="ph-insights">
              <p className="ph-insights-label">KEY INSIGHTS</p>
              <ul>
                <li>Integrating predictive screening into primary care workflows.</li>
                <li>Addressing ethical considerations in patient data management.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PodcastHero;
