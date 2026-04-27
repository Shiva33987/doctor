import React from 'react';
import './RecentDiscussions.css';
import { Play, Clock } from 'lucide-react';

const discussions = [
  {
    ep: '141',
    duration: '38 MIN',
    category: 'RADIOLOGY',
    title: 'AI Diagnostics: Beyond the Hype in Radiology',
    guest: 'Dr. Vikram Nair',
    role: 'Director of Radiology, AIIMS Delhi',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&crop=faces&q=80&w=100&h=100',
    cover: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600&h=340',
  },
  {
    ep: '140',
    duration: '52 MIN',
    category: 'ADMINISTRATION',
    title: 'Rethinking Hospital Administration Post-Crisis',
    guest: 'Dr. Priya Sharma',
    role: 'CEO, Fortis Healthcare',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&crop=faces&q=80&w=100&h=100',
    cover: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600&h=340',
  },
  {
    ep: '139',
    duration: '44 MIN',
    category: 'TELEHEALTH',
    title: 'The Telehealth Evolution: Burnout or Breakthrough?',
    guest: 'Dr. Rohan Mehta',
    role: 'Head of Digital Health, Apollo',
    avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&crop=faces&q=80&w=100&h=100',
    cover: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&q=80&w=600&h=340',
  },
];

const RecentDiscussions = () => {
  return (
    <section className="recent-discussions">
      <div className="container">
        <div className="rd-header">
          <div>
            <span className="rd-label">LATEST EPISODES</span>
            <h2>Recent Discussions</h2>
          </div>
          <a href="#" className="rd-archive-link">VIEW ARCHIVE →</a>
        </div>

        <div className="rd-grid">
          {discussions.map((item, index) => (
            <div key={index} className={`rd-card ${index === 1 ? 'rd-card--featured' : ''}`}>
              {/* Cover Image */}
              <div className="rd-card-cover">
                <img src={item.cover} alt={item.title} />
                <div className="rd-card-overlay" />
                <div className="rd-card-top">
                  <span className="rd-category">{item.category}</span>
                  <button className="rd-play-btn">
                    <Play size={16} fill="white" />
                  </button>
                </div>
                <div className="rd-ep-badge">EP. {item.ep}</div>
              </div>

              {/* Card Body */}
              <div className="rd-card-body">
                <div className="rd-duration">
                  <Clock size={12} />
                  <span>{item.duration}</span>
                </div>
                <h3>{item.title}</h3>
                <div className="rd-guest">
                  <img src={item.avatar} alt={item.guest} className="rd-avatar" />
                  <div>
                    <h4>{item.guest}</h4>
                    <p>{item.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentDiscussions;
