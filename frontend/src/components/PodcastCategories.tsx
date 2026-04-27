import React from 'react';
import './PodcastCategories.css';
import { Stethoscope, Building2, TrendingUp, Users } from 'lucide-react';

const categories = [
  {
    icon: <Stethoscope size={20} />,
    title: 'Clinical Innovation',
    count: '42 Episodes',
    desc: 'Breakthrough treatments, diagnostic advances, and cutting-edge medical technology.',
  },
  {
    icon: <Building2 size={20} />,
    title: 'Hospital Administration',
    count: '28 Episodes',
    desc: 'Strategic leadership, operational excellence, and institutional transformation.',
  },
  {
    icon: <TrendingUp size={20} />,
    title: 'Healthcare Policy',
    count: '35 Episodes',
    desc: 'Regulatory frameworks, public health initiatives, and systemic reform.',
  },
  {
    icon: <Users size={20} />,
    title: 'Patient Care',
    count: '37 Episodes',
    desc: 'Bedside manner, communication strategies, and patient-centered medicine.',
  },
];

const PodcastCategories = () => {
  return (
    <section className="pc-section">
      <div className="container">
        <div className="pc-header">
          <span className="pc-label">EXPLORE BY TOPIC</span>
          <h2>Podcast Categories</h2>
          <p>Curated conversations across the full spectrum of modern medicine in India.</p>
        </div>

        <div className="pc-grid">
          {categories.map((cat) => (
            <a href="#" className="pc-card" key={cat.title}>
              <div className="pc-card-icon">{cat.icon}</div>
              <div className="pc-card-content">
                <h3>{cat.title}</h3>
                <span className="pc-card-count">{cat.count}</span>
                <p>{cat.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PodcastCategories;
