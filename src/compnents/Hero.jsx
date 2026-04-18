// components/HeroSlider.jsx
import React from 'react';
import './HeroSlider.css';

const HeroSlider = () => {
  const slide = {
    tag: 'Welcome to Makes360',
    title: 'Increase Your Business Growth By',
    highlight: '2600%',
    desc: 'Full-stack digital consulting for ambitious businesses. Web, mobile, branding, and marketing — everything your brand needs to soar online.',
    badge: '🚀 India\'s Top Digital Consulting Company',
  };

  return (
    <div className="m360-hero">
      {/* Grid Background Pattern */}
      <div className="m360-grid-background"></div>
      
      <div className="m360-slides-wrap">
        <div className="m360-slide active">
          <div className="m360-slide-inner">
            {/* Content Section */}
            <div className="m360-hero-content">
              <div className="m360-hero-badge">
                <span className="m360-pulse" />
                {slide.badge}
              </div>
              <h1 className="m360-h1">
                {slide.title} <span className="m360-highlight">{slide.highlight}</span>
              </h1>
              <p className="m360-hero-p">{slide.desc}</p>
              <div className="m360-hero-btns">
                <a href="#contact" className="m360-btn-primary">
                  Start Free Trial
                </a>
                <a href="#services" className="m360-btn-outline">
                  View Services
                </a>
              </div>
              <div className="m360-stats">
                <div className="m360-stat">
                  <div className="m360-stat-num">
                    356<span>+</span>
                  </div>
                  <div className="m360-stat-label">Happy Clients</div>
                </div>
                <div className="m360-stat">
                  <div className="m360-stat-num">
                    10<span>+</span>
                  </div>
                  <div className="m360-stat-label">Countries</div>
                </div>
                <div className="m360-stat">
                  <div className="m360-stat-num">
                    4.9<span>★</span>
                  </div>
                  <div className="m360-stat-label">Google Rating</div>
                </div>
              </div>
            </div>

            {/* Team Image - Shows below text on mobile, beside on desktop */}
            <div className="m360-hero-image">
              <img 
                src="https://www.makes360.com/img/home/makes360-team.png" 
                alt="Makes360 Team - Digital Consulting Experts"
                className="m360-team-image"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="m360-wave">
        <svg viewBox="0 0 1440 70" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%' }}>
          <path d="M0,30 C480,70 960,0 1440,30 L1440,70 L0,70 Z" fill="#fff" />
        </svg>
      </div>
    </div>
  );
};

export default HeroSlider;