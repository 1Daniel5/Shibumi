// Subhero.js - "OUR PHILOSOPHY" section
// Shows brand text on left,
// two pics overlapping on right, stats below.

import { useEffect } from 'react';

function Subhero() {
  // Helper function to animate counting up
  function animateCount(element, target) {
    const duration = 2000; // 2 seconds
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Easing function: starts fast, slows down at end
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      element.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(update); // Keep animating
      }
    }

    requestAnimationFrame(update);
  }

  // COUNT-UP ANIMATION// When stats show, numbers go up from 0
  useEffect(() => {
    const stats = document.querySelectorAll('.stat-value');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = parseInt(entry.target.dataset.value);
            animateCount(entry.target, target);
            observer.unobserve(entry.target); // Only animate once
          }
        });
      },
      { threshold: 0.5 }
    );

    stats.forEach((stat) => observer.observe(stat));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="subhero" id="subhero">
      <div className="container">
        <div className="subhero-grid">
          {/* Left side: Text content */}
          <div className="subhero-content">
            <span className="section-tag">Our Philosophy</span>
            <h2 className="section-title">
              Where Tradition Meets Modern Living
            </h2>
            <p>
              At Shibumi Studio, we believe in the beauty of imperfection
              and the wisdom of tradition. Each piece in our collection is
              handcrafted by master artisans who have dedicated their lives
              to the ancient art of Japanese pottery.
            </p>
            <p>
              Our ceramics embody the philosophy of wabi-sabi — finding
              beauty in the imperfect, impermanent, and incomplete. Every
              bowl, vase, and cup carries the unique fingerprint of its
              maker, telling a story of patience, skill, and mindful creation.
            </p>
            <a href="#video" className="link-arrow">
              Discover Our Process <span className="arrow-icon" />
            </a>
          </div>

          {/* Right side: Overlapping images */}
          <div className="subhero-images">
            <div className="subhero-img subhero-img-1">
              <img src="./images/subhero-1.jpg" alt="Artisan shaping clay" />
            </div>
            <div className="subhero-img subhero-img-2">
              <img src="./images/subhero-2.jpg" alt="Collection of ceramic pieces" />
            </div>
            {/* Decorative elements */}
            <div className="subhero-decor" />
            <div className="subhero-dot" />
          </div>
        </div>

        {/* Stats row */}
        <div className="stats">
          <div className="stat">
            <span className="stat-value" data-value="15">0</span>
            <span className="stat-suffix">+</span>
            <span className="stat-label">Master Artisans</span>
          </div>
          <div className="stat">
            <span className="stat-value" data-value="100">0</span>
            <span className="stat-suffix">%</span>
            <span className="stat-label">Handcrafted</span>
          </div>
          <div className="stat">
            <span className="stat-value" data-value="1200">0</span>
            <span className="stat-suffix">°C</span>
            <span className="stat-label">Firing Temperature</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Subhero;
