// components/Footer.jsx
import React from 'react';
import './Footer.css';

const FOOTER_COLUMNS = [
  {
    title: 'Services',
    links: ['Website Development', 'Web App Development', 'Mobile Apps', 'Branding & Design', 'Digital Marketing', 'SEO'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Our Work', 'Testimonials', 'Case Studies', 'Internship', 'Media Coverage'],
  },
  {
    title: 'Industries',
    links: ['Law Firms', 'Real Estate', 'Healthcare', 'Education', 'E-Commerce', 'Startups'],
  },
];

const Footer = () => {
  return (
    <footer>
      <div className="m360-footer-grid">
        <div className="m360-footer-brand">
          <a href="#" className="m360-footer-logo">
            Makes<span>360</span>
          </a>
          <p>
            India's leading digital consulting company since 2018. ISO certified, DPIIT recognised, and trusted by 356+ businesses across 10+ countries.
          </p>
          <div style={{ marginTop: '1rem', display: 'flex', gap: '.45rem', flexWrap: 'wrap' }}>
            {['ISO 9001:2015', 'DPIIT Recognised', 'Trademark ™'].map((b) => (
              <span key={b} style={{ background: 'rgba(58,181,240,0.1)', border: '1px solid rgba(58,181,240,0.2)', borderRadius: '6px', padding: '3px 10px', fontSize: '11px', color: '#7ecff5' }}>
                {b}
              </span>
            ))}
          </div>
        </div>
        {FOOTER_COLUMNS.map((col) => (
          <div className="m360-footer-col" key={col.title}>
            <h5>{col.title}</h5>
            <ul>
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="m360-footer-bottom">
        <p>© 2025 AGI Innovation Makes360 Pvt. Ltd. All rights reserved. | ISO 9001:2015 Certified</p>
        <span className="m360-iso-badge">Best User Choice 2025 · Justdial</span>
      </div>
    </footer>
  );
};

export default Footer;