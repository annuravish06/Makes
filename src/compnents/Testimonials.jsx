// components/Testimonials.jsx
import React, { useState, useEffect } from 'react';
import './Testimonials.css';

const TESTIMONIALS = [
  { initials: 'DA', name: 'Dr. Akanksha Abhishek', role: 'Medical Doctor', text: 'Makes360 is great to work with. The team is always available and they did an incredible job on my website. Highly recommend.' },
  { initials: 'VK', name: 'Vikash Kumar', role: 'Founder, Vikash Institute', text: 'I am getting compliments on my new web design. The investment paid for itself within 2–3 months. Absolutely outstanding work.' },
  { initials: 'AP', name: 'Alok Pandey', role: 'Bollywood Actor & Writer', text: 'Even when the team was working remotely, they always answered my calls. Their service and creativity are truly excellent.' },
  { initials: 'SH', name: 'Shivani', role: 'Digital Influencer', text: 'Their digital marketing strategies helped grow my online presence and reach a much larger audience effectively. Great team!' },
  { initials: 'RS', name: 'Ritesh Shaundilya', role: 'Digital Creator', text: 'My website was delivered with professionalism and care. Makes360 proved to be highly responsive and reliable throughout.' },
  { initials: 'KS', name: 'Kumar Sanjay', role: 'MD, KP Digital Printing Press', text: 'Even after 3 years, Makes360 and the team are still great. We are moving in the right direction. I have no complaints.' },
];

const Testimonials = () => {
  const [idx, setIdx] = useState(0);
  const [perPage, setPerPage] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      setPerPage(window.innerWidth <= 768 ? 1 : 3);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const total = Math.ceil(TESTIMONIALS.length / perPage);
  const next = () => setIdx((i) => (i + 1) % total);
  const prev = () => setIdx((i) => (i - 1 + total) % total);

  return (
    <section id="testimonials" className="m360-sky-section">
      <div className="m360-inner">
        <p className="m360-tag">Client Reviews</p>
        <h2 className="m360-title">What Our Clients Are Saying</h2>
        {/* <p className="m360-sub">
          99.3% satisfaction rate based on 296 verified reviews across Google, Clutch, Justdial and more.
        </p> */}
        <div className="m360-testi-slider">
          <div
            className="m360-testi-track"
            style={{ transform: `translateX(calc(-${idx * 100}% - ${idx * 1.5}rem))` }}
          >
            {TESTIMONIALS.map((t, i) => (
              <div className="m360-testi-card" key={i}>
                <div className="m360-stars">★★★★★</div>
                <p className="m360-ttext">"{t.text}"</p>
                <div className="m360-tauthor">
                  <div className="m360-tavatar">{t.initials}</div>
                  <div>
                    <div className="m360-tname">{t.name}</div>
                    <div className="m360-trole">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="m360-testi-controls">
            <button className="m360-tarrow" onClick={prev}>
              ←
            </button>
            {Array.from({ length: total }).map((_, i) => (
              <button
                key={i}
                className={`m360-tdot${i === idx ? ' active' : ''}`}
                onClick={() => setIdx(i)}
              />
            ))}
            <button className="m360-tarrow" onClick={next}>
              →
            </button>
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: -2, left: 0, right: 0, lineHeight: 0 }}>
        <svg viewBox="0 0 1440 65" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%' }}>
          <path d="M0,32 C480,0 960,65 1440,32 L1440,65 L0,65 Z" fill="#fff" />
        </svg>
      </div>
    </section>
  );
};

export default Testimonials;