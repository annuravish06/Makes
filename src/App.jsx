// App.js
import React, { useEffect } from 'react';
import Navbar from './compnents/Navbar';
import HeroSlider from './compnents/Hero';
import TrustedBy from './compnents/TrustedBy';
import Services from './compnents/Services';
import WhyUs from './compnents/WhyUs';
import Results from './compnents/Results';
import TechStack from './compnents/TechStack';
import Testimonials from './compnents/Testimonials';
import Awards from './compnents/Awards';
import CTA from './compnents/CTA';
import Footer from './compnents/Footer';
import './App.css';
import Partners from './compnents/Partners';
import ParallaxSection from './compnents/ParallaxSection';

function App() {
  useEffect(() => {
    // Intersection Observer for scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observe all sections
    const sections = document.querySelectorAll('.m360-section-animate');
    sections.forEach(section => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="App">
      <Navbar />
      <div className="m360-section-animate"><HeroSlider/></div>
      <div className="m360-section-animate"><TrustedBy /></div>
      <div className="m360-section-animate"><Services /></div>
      <div className="m360-section-animate"><WhyUs /></div>
      <div className="m360-section-animate"><Results /></div>
      <div className="m360-section-animate"><Partners/></div>
      <div className="m360-section-animate"><TechStack /></div>
      <div className="m360-section-animate"><ParallaxSection/></div>
      <div className="m360-section-animate"><Testimonials /></div>
      <div className="m360-section-animate"><Awards /></div>
      <div className="m360-section-animate"><CTA /></div>
      <Footer />
    </div>
  );
}

export default App;