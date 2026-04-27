import React from 'react';
import './Testimonial.css';

const Testimonial = () => {
  return (
    <section className="testimonial">
      <div className="container testimonial-inner">

        {/* Left — Image */}
        <div className="testimonial-img-wrap">
          <img
            src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&crop=top&q=80&w=600&h=700"
            alt="Dr. Aravind Mehta"
          />
          <div className="testimonial-img-overlay" />
          <div className="testimonial-img-badge">
            <span className="testimonial-badge-dot" />
            <div>
              <strong>Verified Member</strong>
              <span>Since 2019</span>
            </div>
          </div>
        </div>

        {/* Right — Quote */}
        <div className="testimonial-content">
          <span className="testimonial-label">MEMBER SPOTLIGHT</span>
          <div className="testimonial-quote-mark">"</div>
          <blockquote>
            White Coat Network has redefined how clinical excellence is perceived
            in India. They translate medical rigour into compelling professional
            narratives that open doors no CV ever could.
          </blockquote>
          <div className="testimonial-author">
            <strong>Dr. Aravind Mehta, MD</strong>
            <span>Director of Cardiology, Apollo Excellence Centers</span>
          </div>
          <div className="testimonial-stats">
            <div className="testimonial-stat">
              <strong>+280%</strong>
              <span>Media Reach</span>
            </div>
            <div className="testimonial-stat-divider" />
            <div className="testimonial-stat">
              <strong>+160%</strong>
              <span>Referral Growth</span>
            </div>
            <div className="testimonial-stat-divider" />
            <div className="testimonial-stat">
              <strong>3</strong>
              <span>Advisory Boards</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonial;
