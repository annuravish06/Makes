// components/TechStack.jsx
import React, { useState } from 'react';
import './TechStack.css';

const TECH = {
  Frontend: [
    { name: 'React.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', color: '#61DAFB' },
    { name: 'Angular', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg', color: '#DD0031' },
    { name: 'Vue.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg', color: '#4FC08D' },
    { name: 'HTML5', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg', color: '#E34F26' },
    { name: 'CSS3', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg', color: '#1572B6' },
    { name: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', color: '#F7DF1E' },
    { name: 'Tailwind CSS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg', color: '#06B6D4' },
    { name: 'Bootstrap', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg', color: '#7952B3' },
  ],
  Backend: [
    { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', color: '#339933' },
    { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', color: '#3776AB' },
    { name: 'PHP', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg', color: '#777BB4' },
    { name: 'Laravel', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg', color: '#FF2D20' },
    { name: 'Java', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg', color: '#007396' },
    { name: 'Django', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg', color: '#092E20' },
    { name: 'Express.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg', color: '#000000' },
    { name: 'REST APIs', logo: 'https://cdn-icons-png.flaticon.com/512/9248/9248247.png', color: '#FF6C37' },
  ],
  Mobile: [
    { name: 'React Native', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', color: '#61DAFB' },
    { name: 'Flutter', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg', color: '#02569B' },
    { name: 'Kotlin', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg', color: '#7F52FF' },
    { name: 'Swift', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg', color: '#FA7343' },
  ],
  Database: [
    { name: 'MySQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg', color: '#4479A1' },
    { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', color: '#47A248' },
    { name: 'PostgreSQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', color: '#336791' },
    { name: 'Firebase', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg', color: '#FFCA28' },
  ],
  'CMS & Ecommerce': [
    { name: 'WordPress', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg', color: '#21759B' },
    { name: 'Shopify', logo: 'https://cdn-icons-png.flaticon.com/512/5969/5969062.png', color: '#7AB55C' },
    { name: 'Magento', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/magento/magento-original.svg', color: '#EE672F' },
    { name: 'Wix', logo: 'https://cdn-icons-png.flaticon.com/512/5969/5969024.png', color: '#0C6EFD' },
  ],
  Design: [
    { name: 'Figma', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg', color: '#F24E1E' },
    { name: 'Adobe XD', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xd/xd-plain.svg', color: '#FF61F6' },
    { name: 'Photoshop', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg', color: '#31A8FF' },
    { name: 'Illustrator', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-plain.svg', color: '#FF9A00' },
  ],
  Marketing: [
    { name: 'Google Ads', logo: 'https://cdn-icons-png.flaticon.com/512/5968/5968860.png', color: '#4285F4' },
    { name: 'Meta Ads', logo: 'https://cdn-icons-png.flaticon.com/512/5968/5968764.png', color: '#1877F2' },
    { name: 'SEO', logo: 'https://cdn-icons-png.flaticon.com/512/8093/8093660.png', color: '#FF9800' },
    { name: 'Google Analytics', logo: 'https://cdn-icons-png.flaticon.com/512/5968/5968876.png', color: '#E37400' },
  ],
};

const TechStack = () => {
  const [techTab, setTechTab] = useState('Frontend');

  return (
    <section id="tech" className="m360-tech-section">
      <div className="m360-inner">
        <div className="m360-tech-header">
          <p className="m360-tag">Technologies We Master</p>
          <h2 className="m360-title">Built on the <span className="m360-tech-highlight">Best Tech Stack</span></h2>
          <p className="m360-sub">
            We leverage cutting-edge technologies and frameworks to build scalable, high-performance solutions tailored to your business needs.
          </p>
        </div>
        
        <div className="m360-tech-tabs">
          {Object.keys(TECH).map((k) => (
            <button
              key={k}
              className={`m360-ttab ${techTab === k ? 'active' : ''}`}
              onClick={() => setTechTab(k)}
            >
              <span className="m360-tab-icon">
                {k === 'Frontend' }
                {k === 'Backend' }
                {k === 'Mobile' }
                {k === 'Database' }
                {k === 'CMS & Ecommerce' }
                {k === 'Design' }
                {k === 'Marketing' }
              </span>
              {k}
            </button>
          ))}
        </div>
        
        <div className="m360-tech-grid">
          {TECH[techTab].map((tech) => (
            <div className="m360-tech-card" key={tech.name}>
              <div className="m360-tech-icon" style={{ background: `${tech.color}15`, borderColor: `${tech.color}40` }}>
                <img src={tech.logo} alt={tech.name} className="m360-tech-logo" />
              </div>
              <span className="m360-tech-name">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Animated background elements */}
      <div className="m360-tech-bg-elements">
        <div className="m360-tech-circle tech-circle-1"></div>
        <div className="m360-tech-circle tech-circle-2"></div>
        <div className="m360-tech-circle tech-circle-3"></div>
      </div>
    </section>
  );
};

export default TechStack;