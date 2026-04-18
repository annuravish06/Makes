// components/Results.jsx
import React from 'react';
import './Results.css';

const RESULTS = [
  { num: '2X–6X', label: 'Revenue Boost' },
  { num: '3X–8X', label: 'Improved Leads' },
  { num: '4X–8X', label: 'Social Engagement' },
  { num: '1000%', label: 'Brand Exposure' },
];

const Results = () => {
  return (
    <section id="results" className="m360-sky-section">
      <div className="m360-inner">
        <p className="m360-tag">Proven Impact</p>
        <h2 className="m360-title">Real Numbers, Real Results</h2>
        {/* <p className="m360-sub">
          Measurable improvements across the board — not theory, tangible data-driven growth for every industry.
        </p> */}
        <div className="m360-results-grid">
          {RESULTS.map((r) => (
            <div className="m360-rcard" key={r.label}>
              <div className="m360-rnum">{r.num}</div>
              <div className="m360-rlabel">{r.label}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: -2, left: 0, right: 0, lineHeight: 0 }}>
        <svg viewBox="0 0 1440 65" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%' }}>
          <path d="M0,0 C720,65 720,65 1440,0 L1440,65 L0,65 Z" fill="#fff" />
        </svg>
      </div>
    </section>
  );
};

export default Results;