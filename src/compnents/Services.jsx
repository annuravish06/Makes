// components/Services.jsx
import React from 'react';
import './Services.css';

const SERVICES = [
  { icon: '🌐', title: 'Website Development', desc: 'Custom, high-performance websites built to convert visitors into customers. From landing pages to complex portals.' },
  { icon: '⚙️', title: 'Web App Development', desc: 'Scalable SaaS platforms, ERP, CRM and custom web applications tailored to your business workflows.' },
  { icon: '📱', title: 'Mobile App Development', desc: 'iOS and Android apps built with React Native and Flutter. Smooth, native experiences that users love.' },
  { icon: '🎨', title: 'Branding & Design', desc: 'Logo, brand identity, UI/UX design and visual systems that make your business memorable and trustworthy.' },
  { icon: '📣', title: 'Digital Marketing', desc: 'Google Ads, Meta Ads, and data-driven campaigns that generate qualified leads and maximize ROI.' },
  { icon: '🔍', title: 'SEO & ORM', desc: 'Dominate search rankings and manage your online reputation with proven strategies and tools.' },
];

const Services = () => {
  return (
    <section id="services" className="m360-services-section">
      {/* Background Curves */}
      <div className="m360-services-bg">
        <div className="m360-services-curve curve-1"></div>
        <div className="m360-services-curve curve-2"></div>
        <div className="m360-services-curve curve-3"></div>
        <div className="m360-services-circle circle-1"></div>
        <div className="m360-services-circle circle-2"></div>
        <div className="m360-services-circle circle-3"></div>
      </div>

      <div className="m360-inner">
        <div className="m360-services-header">
          <p className="m360-tag">What We Do</p>
          <h2 className="m360-title">
            Full-Stack Digital Services
            <br />
            for <span className="m360-title-highlight">Every Business</span>
          </h2>
          <p className="m360-sub">
            From web development to digital marketing — everything your business needs to succeed online.
          </p>
        </div>
        
        <div className="m360-services-grid">
          {SERVICES.map((s, index) => (
            <div className="m360-scard" key={s.title} style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="m360-sicon">
                <span className="m360-sicon-emoji">{s.icon}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className="m360-card-hover-effect"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="m360-services-wave">
        <svg viewBox="0 0 1440 65" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,32 C360,65 1080,0 1440,32 L1440,65 L0,65 Z" fill="#fff" />
        </svg>
      </div>
    </section>
  );
};

export default Services;