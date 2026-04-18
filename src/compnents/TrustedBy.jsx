// components/TrustedBy.jsx
import React from 'react';
import './TrustedBy.css';

// Certification badges with images
const CERTIFICATIONS = [
  {
    id: 'iso',
    name: 'ISO Certified Company',
    imageUrl: 'https://www.makes360.com/img/highlight/makes360-iso-certified-company.png',
    alt: 'ISO 9001:2015 Certified'
  },
  {
    id: 'niti',
    name: 'Supported by NITI Aayog',
    imageUrl: 'https://www.makes360.com/img/highlight/supported-by-niti-aayog.png',
    alt: 'Supported by NITI Aayog'
  },
  {
    id: 'acic',
    name: 'Supported by ACIC Rise',
    imageUrl: 'https://www.makes360.com/img/highlight/supported-by-acic-rise.png',
    alt: 'Supported by ACIC Rise'
  },
  {
    id: 'startup',
    name: 'Supported by Startup India',
    imageUrl: 'https://www.makes360.com/img/highlight/supported-by-startup-india.png',
    alt: 'Supported by Startup India'
  }
];



const TrustedBy = () => {
  return (
    <div className="m360-trusted">
      <div className="m360-trusted-inner">
        {/* Certifications Section with Images */}
        <div className="m360-certifications">
          <div className="m360-trusted-label">Our Certifications</div>
          <div className="m360-certification-logos">
            {CERTIFICATIONS.map((cert) => (
              <div className="m360-cert-item" key={cert.id}>
                <img 
                  src={cert.imageUrl} 
                  alt={cert.alt}
                  className="m360-cert-image"
                  loading="lazy"
                />
                <span className="m360-cert-name">{cert.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Partners Section */}
     
      </div>
      
      <div style={{ position: 'relative', marginTop: '2rem', lineHeight: 0 }}>
        <svg viewBox="0 0 1440 55" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%' }}>
          <path d="M0,0 C480,55 960,55 1440,0 L1440,55 L0,55 Z" fill="#e8f7ff" />
        </svg>
      </div>
    </div>
  );
};

export default TrustedBy;