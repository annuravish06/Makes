// components/CTA.jsx
import React from 'react';
import './CTA.css';

const CTA = () => {
  return (
    <section className="m360-cta" id="contact">
      <div style={{ position: 'absolute', top: -2, left: 0, right: 0, lineHeight: 0 }}>
        <svg viewBox="0 0 1440 65" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%' }}>
          <path d="M0,32 C360,0 1080,65 1440,32 L1440,0 L0,0 Z" fill="#fff" />
        </svg>
      </div>
      <div className="m360-cta-inner">
        <p className="m360-tag" style={{ textAlign: 'center' }}>
          Get Started
        </p>
        <h2 className="m360-title" style={{ textAlign: 'center' }}>
          Ready to Grow Your Business?
        </h2>
        <p className="m360-sub" style={{ margin: '0 auto', textAlign: 'center' }}>
          Start with a free trial or book a free consultation. We build your project first — you pay only when satisfied.
        </p>
        <div className="m360-cta-btns">
          <a href="https://www.makes360.com/free-trials/" className="m360-btn-primary" target="_blank" rel="noreferrer">
            Start Free Trial
          </a>
          <a href="https://www.makes360.com/contact/" className="m360-btn-outline" target="_blank" rel="noreferrer">
            Book Free Consultation
          </a>
        </div>
        <div className="m360-cta-meta">
          <span>📞 +91 9132103210</span>
          <span>🕐 10AM – 6:30PM, Mon–Fri</span>
          <span>📍 Sector 112, Landran, Mohali</span>
        </div>
      </div>
    </section>
  );
};

export default CTA;