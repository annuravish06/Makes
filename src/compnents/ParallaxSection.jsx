// components/ParallaxSection.jsx
import React, { useState, useEffect, useRef } from 'react';
import './ParallaxSection.css';

const ParallaxSection = () => {
  const [scrollY, setScrollY] = useState(0);
  const sectionRef = useRef(null);
  const [sectionOffsetTop, setSectionOffsetTop] = useState(0);
  const [sectionHeight, setSectionHeight] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (section) {
      setSectionOffsetTop(section.offsetTop);
      setSectionHeight(section.offsetHeight);
    }

    const handleScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        setScrollY(window.scrollY);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section className="m360-parallax-section" ref={sectionRef}>
      {/* Animated Background */}
      <div className="m360-parallax-bg">
        {/* Gradient Orbs */}
        <div className="m360-orb orb-1"></div>
        <div className="m360-orb orb-2"></div>
        <div className="m360-orb orb-3"></div>
        <div className="m360-orb orb-4"></div>
        
        {/* Grid Pattern */}
        <div className="m360-grid-pattern"></div>
        
        {/* Diagonal Lines */}
        <div className="m360-diagonal-lines"></div>
        
        {/* Dot Pattern */}
        <div className="m360-dot-pattern"></div>
        
        {/* Animated Waves */}
        <div className="m360-waves">
          <svg className="m360-wave-svg" viewBox="0 0 1440 320" preserveAspectRatio="none">
            <path fill="rgba(58, 181, 240, 0.1)" d="M0,192L48,197.3C96,203,192,213,288,208C384,203,480,181,576,176C672,171,768,181,864,186.7C960,192,1056,192,1152,186.7C1248,181,1344,171,1392,165.3L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>
          <svg className="m360-wave-svg wave2" viewBox="0 0 1440 320" preserveAspectRatio="none">
            <path fill="rgba(10, 143, 212, 0.15)" d="M0,224L48,213.3C96,203,192,181,288,176C384,171,480,181,576,197.3C672,213,768,235,864,229.3C960,224,1056,192,1152,176C1248,160,1344,160,1392,160L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>
        </div>
      </div>

      {/* Content - No Scroll Movement */}
      <div className="m360-parallax-content-wrapper">
        {/* Section 1 - Left Text + Right Image */}
        <div className="m360-parallax-content section-1">
          <div className="m360-content-layout">
            {/* Left Side - Text */}
            <div className="m360-left-text">
              <div className="m360-parallax-badge">Why Choose Makes360</div>
              <h2 className="m360-parallax-title">
                We Don't Just Build <span className="m360-parallax-highlight">Websites</span>
              </h2>
              <h2 className="m360-parallax-title">
                We Build <span className="m360-parallax-highlight">Business Growth</span>
              </h2>
              <p className="m360-parallax-desc">
                With over 356+ happy clients across 10+ countries, we've helped businesses achieve 2X-6X revenue growth. 
                Our result-first approach ensures you pay only when you're satisfied.
              </p>
              <div className="m360-parallax-btns">
                <a href="#contact" className="m360-parallax-btn-primary">Start Free Trial</a>
                <a href="#services" className="m360-parallax-btn-outline">View Services</a>
              </div>
            </div>

            {/* Right Side - Single Image (Awards & Certifications) */}
            <div className="m360-right-image">
              <img 
                src="https://www.makes360.com/testimonials/images/awards-certifications-min.png" 
                alt="Awards & Certifications - Makes360 Recognitions"
                className="m360-awards-image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ParallaxSection;