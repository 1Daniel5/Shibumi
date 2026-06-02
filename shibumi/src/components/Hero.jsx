// Hero.js - big banner at top
// First thing users see - full screen pic
// with main title and buttons.

import { useEffect } from 'react';

function Hero() {
  // PARALLAX EFFECT// As you scroll down, the background image moves slower than
  // the rest of the page, creating a cool depth effect.
  useEffect(() => {
    const handleScroll = () => {
      const hero = document.querySelector('.hero');
      if (hero) {
        const scrolled = window.scrollY;
        const heroBg = hero.querySelector('.hero-bg img');
        // Only apply effect while hero is visible on screen
        if (heroBg && scrolled < window.innerHeight) {
          heroBg.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="hero" id="hero">
      {/* Background image */}
      <div className="hero-bg">
        <img src="./images/hero-bg.jpg" alt="" />
      </div>

      {/* Dark overlay to make text readable */}
      <div className="hero-overlay" />

      {/* Text content centered on top */}
      <div className="hero-content">
        <span className="hero-tagline">Handcrafted in Japan</span>
        <h1 className="hero-title">
          The Art of<br />Understated<br />Elegance
        </h1>
        <div className="hero-buttons">
          <a href="#products" className="btn btn-primary">
            Explore Collection
          </a>
          <a href="#about" className="btn btn-secondary">
            Our Story
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
