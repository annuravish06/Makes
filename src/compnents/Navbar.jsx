// components/Navbar.jsx
import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="m360-nav">
        <div className="m360-nav-inner">
          <a href="#" className="m360-logo">
            Makes<span>360</span>
          </a>
          <ul className="m360-nav-links">
            {['Services', 'Why Us', 'Results', 'Testimonials', 'Contact'].map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase().replace(' ', '')}`}>{l}</a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="m360-nav-cta">
            Free Trial →
          </a>
          <button className="m360-hamburger" onClick={() => setMenuOpen((o) => !o)}>
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>
      <div className={`m360-mobile-menu${menuOpen ? ' open' : ''}`}>
        <ul>
          {['Services', 'Why Us', 'Results', 'Testimonials', 'Contact'].map((l) => (
            <li key={l}>
              <a href={`#${l.toLowerCase().replace(' ', '')}`} onClick={() => setMenuOpen(false)}>
                {l}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Navbar;