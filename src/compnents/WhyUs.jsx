// components/WhyUs.jsx
import React from 'react';
import './WhyUs.css';

const RATINGS = [
  { score: '4.9', platform: 'Google' },
  { score: '5.0', platform: 'Clutch' },
  { score: '5.0', platform: 'GoodFirms' },
  { score: '4.9', platform: 'Justdial' },
  { score: '4.5', platform: 'Trustpilot' },
  { score: '4.9', platform: 'Glassdoor' },
];

const WHY_ITEMS = [
  ['ISO 9001:2015 Certified Quality', 'Every deliverable meets international quality standards. No shortcuts, no compromises.'],
  ['DPIIT & Startup India Recognised', 'Officially recognised by the Government of India as an innovative startup.'],
  ['Dedicated Client Portal', 'Track progress, view invoices, and manage every project in one secure portal.'],
  ['300+ Businesses Served Globally', 'Proven across 10+ countries with a 99.3% client satisfaction rate.'],
];

const WhyUs = () => {
  return (
    <section id="whyus" className="m360-white-section">
      <div className="m360-inner">
        <div className="m360-why-grid">
          <div>
            <p className="m360-tag">Why Makes360</p>
            <h2 className="m360-title">
              Results First,
              <br />
              Payment Second
            </h2>
            <p className="m360-sub">
              Free trials, transparent pricing, and a 30-day money-back guarantee — we deliver value before charging for it.
            </p>
            <div className="m360-why-items">
              {WHY_ITEMS.map(([h, p]) => (
                <div className="m360-why-item" key={h}>
                  <div className="m360-check">✓</div>
                  <div>
                    <h4>{h}</h4>
                    <p>{p}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="m360-why-visual">
            <div className="m360-guarantee">
              <div className="big">30-Day</div>
              <div className="big">Money Back</div>
              <p>100% refund if you're not completely satisfied. No questions asked.</p>
            </div>
            <div className="m360-ratings">
              {RATINGS.map((r) => (
                <div className="m360-ritem" key={r.platform}>
                  <div className="m360-rscore">{r.score}</div>
                  <div className="m360-rplatform">{r.platform}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;