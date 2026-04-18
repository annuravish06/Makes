
import React, { useState, useEffect } from 'react';
import './Awards.css';

const AWARDS = [
  { 
    id: 1,
    title: 'Best Entrepreneur Award 2024', 
    desc: 'Founder Anish Kumar honoured with the Best Entrepreneur Award, presented by Ashneer Grover for outstanding leadership.',
    image: 'https://www.makes360.com/img/makes360-founder.jpg',
    alt: 'Founder Anish Kumar with Award'
  },
  { 
    id: 2,
    title: 'ISO 9001:2015 Certified', 
    desc: 'Quality Management Systems certification affirming our commitment to delivering consistent, high-quality digital services since 2023.',
    image: 'https://www.makes360.com/img/makes360-office-team.jpg',
    alt: 'Makes360 Office Team'
  },
  { 
    id: 3,
    title: 'DPIIT Recognised Startup', 
    desc: 'Officially recognised by the Department for Promotion of Industry and Internal Trade, Government of India in 2024.',
    image: 'https://www.makes360.com/img/makes360-company-team.jpg',
    alt: 'Makes360 Company Team'
  },
];

const Awards = () => {
  const [imagesLoaded, setImagesLoaded] = useState({});

  useEffect(() => {
    AWARDS.forEach((award) => {
      const img = new Image();
      img.src = award.image;
      img.onload = () => {
        setImagesLoaded(prev => ({ ...prev, [award.id]: true }));
      };
    });
  }, []);

  return (
    <section id="awards" className="m360-awards-section">
      <div className="m360-inner">
        <div className="m360-awards-header">
          <p className="m360-tag">Recognition & Team</p>
          <h2 className="m360-title">Awards & <span className="m360-awards-highlight">Our Leadership</span></h2>
          <p className="m360-sub">
            Building trust and earning recognition since 2018 — from government bodies, industry platforms, and global media.
          </p>
        </div>
        
        <div className="m360-awards-grid">
          {AWARDS.map((award, index) => (
            <div className="m360-award-card" key={award.id} style={{ animationDelay: `${index * 0.2}s` }}>
              <div className="m360-award-image-wrapper">
                <div className="m360-award-image-container">
                  {!imagesLoaded[award.id] && <div className="m360-image-loader"></div>}
                  <img 
                    src={award.image} 
                    alt={award.alt}
                    className={`m360-award-image ${imagesLoaded[award.id] ? 'loaded' : ''}`}
                    loading="lazy"
                  />
                  <div className="m360-image-overlay"></div>
                </div>
                <div className="m360-award-badge">
                  <span className="m360-badge-icon">🏆</span>
                </div>
              </div>
              <div className="m360-award-content">
                <h3 className="m360-award-title">{award.title}</h3>
                <p className="m360-award-description">{award.desc}</p>
                <div className="m360-award-link">
                  <span className="m360-learn-more">Learn More</span>
                  <svg className="m360-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
     
      <div className="m360-awards-bg">
        <div className="m360-bg-circle circle-1"></div>
        <div className="m360-bg-circle circle-2"></div>
        <div className="m360-bg-circle circle-3"></div>
      </div>
    </section>
  );
};

export default Awards;