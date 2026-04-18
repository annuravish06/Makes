// components/Partners.jsx
import React from 'react';
import './Partners.css';

const partners = [
  { name: 'Microsoft Gold Partner', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoft/microsoft-original.svg', color: '#F25022' },
  { name: 'OpenAI Partner', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg', color: '#10A37F' },
  { name: 'Meta Business Partner', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/meta/meta-original.svg', color: '#0064E1' },
  { name: 'Google Premier Partner', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg', color: '#4285F4' },
  { name: 'AWS Partner Network', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg', color: '#FF9900' },
  { name: 'Razorpay Partner', logo: 'https://razorpay.com/assets/razorpay-icon.svg', color: '#0B2F9F' },
  { name: 'Google Cloud Partner', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg', color: '#4285F4' },
  { name: 'GoDaddy Pro Partner', logo: 'https://cdn-icons-png.flaticon.com/512/5969/5969134.png', color: '#1BDBDB' },
  { name: 'DigitalOcean Partner', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/digitalocean/digitalocean-original.svg', color: '#0080FF' },
  { name: 'Trustpilot Partner', logo: 'https://cdn-icons-png.flaticon.com/512/5969/5969038.png', color: '#00B67A' },
  { name: 'HubSpot Partner Agency', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/hubspot/hubspot-original.svg', color: '#FF7A59' },
  { name: 'Rapid API', logo: 'https://cdn-icons-png.flaticon.com/512/5969/5969122.png', color: '#0066FF' },
];

const Partners = () => {
  return (
    <section className="m360-partners-section">
      {/* Background decoration */}
      <div className="m360-partners-bg">
        <div className="m360-partners-glow glow-1"></div>
        <div className="m360-partners-glow glow-2"></div>
        <div className="m360-partners-glow glow-3"></div>
      </div>

      <div className="m360-partners-container">
        <div className="m360-partners-header">
          <p className="m360-partners-tag">Trusted Partnerships</p>
          <h2 className="m360-partners-title">
            In Association With <span className="m360-partners-highlight">Industry Leaders</span>
          </h2>
          <p className="m360-partners-sub">
            We collaborate with the world's most trusted technology platforms to deliver exceptional results
          </p>
        </div>

        <div className="m360-partners-marquee-wrapper">
          <div className="m360-partners-marquee">
            {[...partners, ...partners].map((partner, i) => (
              <div key={`${partner.name}-${i}`} className="m360-partner-card">
                <div className="m360-partner-logo-wrapper">
                  <img 
                    src={partner.logo} 
                    alt={partner.name}
                    className="m360-partner-logo"
                    loading="lazy"
                    onError={(e) => {
                      e.target.src = 'https://cdn-icons-png.flaticon.com/512/1006/1006771.png';
                    }}
                  />
                </div>
                <span className="m360-partner-name">{partner.name}</span>
                <div className="m360-partner-hover-effect"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="m360-partners-stats">
          <div className="m360-stat-item">
            <div className="m360-stat-number">12+</div>
            <div className="m360-stat-label">Global Partners</div>
          </div>
          <div className="m360-stat-item">
            <div className="m360-stat-number">500+</div>
            <div className="m360-stat-label">Successful Projects</div>
          </div>
          <div className="m360-stat-item">
            <div className="m360-stat-number">10+</div>
            <div className="m360-stat-label">Countries</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;