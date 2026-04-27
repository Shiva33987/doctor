import React, { useState } from 'react';
import './Journal.css';
import { Clock, ArrowRight, Download, BookOpen } from 'lucide-react';

const tabs = ['All', 'Doctor Insights', 'Case Studies', 'Healthcare Trends', 'Patient Awareness'];

const featured = {
  category: 'HEALTHCARE TRENDS',
  tag: 'FEATURED',
  title: 'The Evolution of Telemetry in Post-Operative Critical Care',
  description:
    'A comprehensive analysis of how continuous remote monitoring is systematically reducing readmission rates and improving patient outcomes in cardiovascular surgery wards across India.',
  author: 'Dr. Ananya Krishnan, MD',
  authorInitials: 'AK',
  date: 'October 12, 2024',
  readTime: '8 min read',
  img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=900&h=600',
};

const publications = [
  {
    category: 'CASE STUDIES',
    title: 'Atypical Presentation of Autoimmune Encephalitis',
    description: 'Detailing a complex diagnostic journey involving a 34-year-old patient presenting with acute psychiatric symptoms before neurological signs emerged.',
    author: 'Dr. Vikram Nair',
    readTime: '6 min',
    img: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&q=80&w=600&h=380',
  },
  {
    category: 'DOCTOR INSIGHTS',
    title: 'Addressing Burnout in Emergency Medicine',
    description: 'Strategic institutional changes that have proven effective in mitigating stress and retaining top talent in high-pressure emergency departments.',
    author: 'Dr. Priya Sharma',
    readTime: '5 min',
    img: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&q=80&w=600&h=380',
  },
  {
    category: 'PATIENT AWARENESS',
    title: 'The Efficacy of Early Screening in Oncology',
    description: 'Reviewing the statistical impact of community outreach programs on early-stage detection rates for preventable cancers across rural India.',
    author: 'Dr. Rohan Mehta',
    readTime: '7 min',
    img: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600&h=380',
  },
];

const Journal = () => {
  const [activeTab, setActiveTab] = useState('All');

  return (
    <div className="journal-page">

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="journal-hero">
        <div className="journal-hero-bg" />
        <div className="container journal-hero-inner">
          <span className="journal-label">THE CLINICAL JOURNAL</span>
          <h1>Where Medicine<br />Meets Intellect</h1>
          <p>Peer-reviewed insights, in-depth case studies, and the latest in healthcare trends from India's leading medical authorities.</p>
          <div className="journal-hero-stats">
            <div className="journal-hero-stat">
              <strong>240+</strong><span>Articles Published</span>
            </div>
            <div className="journal-hero-stat-divider" />
            <div className="journal-hero-stat">
              <strong>80+</strong><span>Contributing Authors</span>
            </div>
            <div className="journal-hero-stat-divider" />
            <div className="journal-hero-stat">
              <strong>Quarterly</strong><span>Print Edition</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Tabs ──────────────────────────────────────────────── */}
      <div className="journal-tabs-wrapper">
        <div className="container">
          <div className="journal-tabs">
            {tabs.map((tab) => (
              <button
                key={tab}
                className={`journal-tab${activeTab === tab ? ' active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Featured Article ──────────────────────────────────── */}
      <section className="journal-featured">
        <div className="container">
          <div className="jf-grid">
            <div className="jf-image">
              <img src={featured.img} alt={featured.title} />
              <div className="jf-image-overlay" />
              <span className="jf-tag">{featured.tag}</span>
            </div>
            <div className="jf-content">
              <span className="journal-category">{featured.category}</span>
              <h2>{featured.title}</h2>
              <p>{featured.description}</p>
              <div className="jf-meta">
                <div className="jf-author">
                  <div className="jf-avatar">{featured.authorInitials}</div>
                  <div>
                    <strong>{featured.author}</strong>
                    <span>{featured.date} · {featured.readTime}</span>
                  </div>
                </div>
                <a href="#" className="jf-read-btn">
                  Read Article <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Latest Publications ───────────────────────────────── */}
      <section className="journal-latest">
        <div className="container">
          <div className="journal-section-header">
            <div>
              <span className="journal-label">LATEST</span>
              <h2>Recent Publications</h2>
            </div>
            <a href="#" className="journal-view-all">View All Articles →</a>
          </div>

          <div className="jp-grid">
            {publications.map((article, i) => (
              <article className="jp-card" key={i}>
                <div className="jp-card-img">
                  <img src={article.img} alt={article.title} />
                  <div className="jp-card-img-overlay" />
                  <span className="jp-category">{article.category}</span>
                </div>
                <div className="jp-card-body">
                  <h3>{article.title}</h3>
                  <p>{article.description}</p>
                  <div className="jp-card-footer">
                    <div className="jp-author-row">
                      <span className="jp-author">{article.author}</span>
                      <span className="jp-read-time">
                        <Clock size={11} /> {article.readTime}
                      </span>
                    </div>
                    <a href="#" className="jp-arrow"><ArrowRight size={16} /></a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="journal-load-more">
            <button className="journal-load-btn">
              <BookOpen size={16} /> Load More Articles
            </button>
          </div>
        </div>
      </section>

      {/* ── Quarterly Review ──────────────────────────────────── */}
      <section className="journal-quarterly">
        <div className="container">
          <div className="jq-inner">
            <div className="jq-cover">
              <div className="jq-magazine">
                <div className="jq-magazine-top">WHITE COAT NETWORK</div>
                <div className="jq-magazine-body">
                  <p className="jq-vol">VOL. 4 · WINTER 2024</p>
                  <h4>The Future of Genomics</h4>
                  <p className="jq-sub">Special Edition</p>
                </div>
                <div className="jq-magazine-bar" />
              </div>
            </div>
            <div className="jq-content">
              <span className="journal-label">QUARTERLY REVIEW</span>
              <h2>The Quarterly Review</h2>
              <p className="jq-edition">Volume 4 · Winter Edition</p>
              <p>
                Our flagship digital publication featuring deep dives into the year's most pivotal
                medical breakthroughs, exclusive interviews with department heads, and an extensive
                review of emerging clinical technologies across India.
              </p>
              <div className="jq-actions">
                <button className="jq-btn-primary">
                  <Download size={15} /> Download Digital Copy
                </button>
                <button className="jq-btn-outline">View Past Issues</button>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Journal;
