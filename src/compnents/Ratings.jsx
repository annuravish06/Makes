import React from 'react';
import { ratings } from '../compnents/data/data';

const Ratings = () => (
  <div className="m-section">
    <span className="m-tag">Rated & Trusted</span>
    <h2 className="m-heading">Trusted by Top Platforms</h2>
    <p className="m-sub">Recognized for excellence — a top-rated choice across all leading platforms worldwide.</p>
    <div className="m-ratings-grid">
      {ratings.map(r => (
        <div key={r.platform} className="m-rating-card">
          <div className="platform">{r.platform}</div>
          <div className="score">{r.score}</div>
          <div className="stars">{r.stars}</div>
        </div>
      ))}
    </div>
  </div>
);

export default Ratings;