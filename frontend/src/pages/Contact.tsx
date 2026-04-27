import React, { useState } from 'react';
import './Contact.css';
import { Stethoscope, Building2, Sparkles, Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react';

const channels = [
  {
    icon: <Stethoscope size={20} />,
    title: 'Clinical Professionals',
    desc: 'For physicians, researchers, and clinical leaders interested in editorial contributions, journal submissions, or network membership.',
  },
  {
    icon: <Building2 size={20} />,
    title: 'Institutions & Hospitals',
    desc: 'For health systems and academic medical centers inquiring about institutional partnerships, awards programs, and branding initiatives.',
  },
  {
    icon: <Sparkles size={20} />,
    title: 'Media & Sponsorship',
    desc: 'For industry partners exploring podcast sponsorships, journal advertising, and aligned corporate media placements.',
  },
];

const Contact = () => {
  const [form, setForm] = useState({
    fullName: '',
    title: '',
    email: '',
    institution: '',
    inquiry: '',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', form);
  };

  return (
    <div className="contact-page">

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="contact-hero">
        <div className="contact-hero-bg" />
        <div className="container contact-hero-inner">
          <span className="contact-label">GET IN TOUCH</span>
          <h1>Direct Inquiries</h1>
          <p>
            Connect with the intellectual authority in healthcare media. Our editorial
            board reviews all formal inquiries within 2–3 business days.
          </p>
        </div>
      </section>

      {/* ── Channels ──────────────────────────────────────────── */}
      <section className="contact-channels">
        <div className="container">
          <div className="contact-channels-grid">
            {channels.map((ch, i) => (
              <div className="contact-channel-card" key={i}>
                <div className="contact-channel-icon">{ch.icon}</div>
                <h3>{ch.title}</h3>
                <p>{ch.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Form Section ──────────────────────────────────────── */}
      <section className="contact-form-section" id="contact-form">
        <div className="container contact-form-grid">

          {/* Left — Info */}
          <div className="contact-form-left">
            <div className="contact-form-info">
              <span className="contact-label">PROFESSIONAL CORRESPONDENCE</span>
              <h2>Submit Your Inquiry</h2>
              <p>
                Please complete the form with accurate professional details. All submissions
                are reviewed by our editorial committee to ensure alignment with our network standards.
              </p>
            </div>

            {/* Trust indicators */}
            <div className="contact-trust">
              <div className="contact-trust-item">
                <CheckCircle2 size={16} />
                <span>Response within 48 hours</span>
              </div>
              <div className="contact-trust-item">
                <CheckCircle2 size={16} />
                <span>Confidential review process</span>
              </div>
              <div className="contact-trust-item">
                <CheckCircle2 size={16} />
                <span>No commitment required</span>
              </div>
            </div>

            {/* Contact details */}
            <div className="contact-details">
              <div className="contact-detail-item">
                <Mail size={18} />
                <div>
                  <strong>Email</strong>
                  <span>editorial@whitecoatnetwork.in</span>
                </div>
              </div>
              <div className="contact-detail-item">
                <Phone size={18} />
                <div>
                  <strong>Phone</strong>
                  <span>+91 (0) 22 4567 8900</span>
                </div>
              </div>
              <div className="contact-detail-item">
                <MapPin size={18} />
                <div>
                  <strong>Office</strong>
                  <span>Mumbai, Maharashtra, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="fullName">FULL NAME <span className="req">*</span></label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="Dr. Arjun Mehta"
                  value={form.fullName}
                  onChange={handleChange}
                  autoComplete="name"
                />
              </div>
              <div className="contact-field">
                <label htmlFor="title">PROFESSIONAL TITLE</label>
                <input
                  id="title"
                  name="title"
                  type="text"
                  placeholder="Chief of Surgery"
                  value={form.title}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="email">EMAIL ADDRESS <span className="req">*</span></label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="arjun.mehta@hospital.org"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                />
              </div>
              <div className="contact-field">
                <label htmlFor="institution">INSTITUTION / ORGANIZATION</label>
                <input
                  id="institution"
                  name="institution"
                  type="text"
                  placeholder="Apollo Medical Center"
                  value={form.institution}
                  onChange={handleChange}
                  autoComplete="organization"
                />
              </div>
            </div>

            <div className="contact-field contact-field--full">
              <label htmlFor="inquiry">NATURE OF INQUIRY <span className="req">*</span></label>
              <select
                id="inquiry"
                name="inquiry"
                value={form.inquiry}
                onChange={handleChange}
              >
                <option value="" disabled>Select an option...</option>
                <option value="editorial">Editorial Contribution</option>
                <option value="membership">Network Membership</option>
                <option value="institutional">Institutional Partnership</option>
                <option value="sponsorship">Media & Sponsorship</option>
                <option value="awards">Awards Programme</option>
                <option value="press">Press Inquiry</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="contact-field contact-field--full">
              <label htmlFor="message">MESSAGE</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Please detail your request or proposition..."
                value={form.message}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="contact-submit-btn">
              Submit Inquiry →
            </button>
          </form>
        </div>
      </section>

    </div>
  );
};

export default Contact;
