import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './Pillars.css';

const pillarsData = [
  {
    number: '01',
    title: 'Branding',
    desc: 'Strategic positioning and premium visibility for India\'s leading physicians and hospitals.',
    link: 'Explore Branding',
    href: '/branding',
    img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600&h=400',
  },
  {
    number: '02',
    title: 'Podcast',
    desc: 'Amplify your clinical voice to a broader audience of healthcare professionals across India.',
    link: 'Listen Now',
    href: '/podcast',
    img: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&q=80&w=600&h=400',
  },
  {
    number: '03',
    title: 'Awards',
    desc: 'Recognising excellence and intellectual authority in Indian healthcare every year.',
    link: 'View Honorees',
    href: '/awards',
    img: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&q=80&w=600&h=400',
  },
  {
    number: '04',
    title: 'Journal',
    desc: 'Peer-reviewed insights, case studies, and clinical narratives from India\'s top doctors.',
    link: 'Read Articles',
    href: '/journal',
    img: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=600&h=400',
  },
];

const Pillars = () => {
  return (
    <section className="pillars">
      <div className="container">
        <div className="pillars-header">
          <div>
            <span className="pillars-label">WHAT WE DO</span>
            <h2>Our Pillars of Excellence</h2>
          </div>
          <p>Four interconnected platforms that together define India's most trusted healthcare media network.</p>
        </div>

        <div className="pillars-grid">
          {pillarsData.map((item) => (
            <Link to={item.href} key={item.number} className="pillar-card">
              <div className="pillar-img">
                <img src={item.img} alt={item.title} />
                <div className="pillar-img-overlay" />
                <span className="pillar-num">{item.number}</span>
              </div>
              <div className="pillar-body">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <div className="pillar-link">
                  {item.link} <ArrowRight size={14} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pillars;
