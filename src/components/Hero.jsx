// src/components/Hero.jsx
import React from 'react';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <h2 className="hero-title floating floating-delay-1">
          Explore Movies <br />
          <span className="gradient-text">Beyond Gravity</span>
        </h2>
        <p className="hero-subtitle floating floating-delay-2">
          Discover a universe of cinematic masterpieces.
        </p>
      </div>
    </section>
  );
}
