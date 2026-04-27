import React from 'react';
import './PodcastStats.css';

const stats = [
  { value: '50K+', label: 'Monthly Listeners', desc: 'Across all major platforms' },
  { value: '142+', label: 'Episodes Published', desc: 'New episode every week' },
  { value: '80+', label: 'Expert Guests', desc: 'India\'s top medical minds' },
  { value: '4.9★', label: 'Average Rating', desc: 'On Apple & Spotify' },
];

const quotes = [
  {
    text: 'The most intellectually rigorous medical podcast in India. Essential listening for any serious clinician.',
    author: 'Dr. Vikram Nair',
    role: 'Director of Radiology, AIIMS Delhi',
    img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&crop=faces&q=80&w=80&h=80',
  },
  {
    text: 'Every episode challenges my thinking. The quality of guests and depth of conversation is unmatched.',
    author: 'Dr. Priya Sharma',
    role: 'CEO, Fortis Healthcare',
    img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&crop=faces&q=80&w=80&h=80',
  },
];

const PodcastStats = () => {
  return (
    <section className="ps-section">
      <div className="ps-bg" />
      <div className="container">

        {/* Stats Row */}
        <div className="ps-stats-grid">
          {stats.map((s) => (
            <div className="ps-stat" key={s.label}>
              <span className="ps-stat-value">{s.value}</span>
              <span className="ps-stat-label">{s.label}</span>
              <span className="ps-stat-desc">{s.desc}</span>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="ps-divider" />

        {/* Listener Quotes */}
        <div className="ps-quotes-header">
          <span className="ps-label">LISTENER REVIEWS</span>
          <h2>What Our Audience Says</h2>
        </div>
        <div className="ps-quotes-grid">
          {quotes.map((q, i) => (
            <div className="ps-quote-card" key={i}>
              <div className="ps-quote-mark">"</div>
              <p>{q.text}</p>
              <div className="ps-quote-author">
                <img src={q.img} alt={q.author} />
                <div>
                  <strong>{q.author}</strong>
                  <span>{q.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PodcastStats;
