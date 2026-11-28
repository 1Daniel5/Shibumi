// =
// Footer.js - THE BOTTOM OF THE PAGE
// =
// Shows brand info, navigation links, newsletter signup,
// and copyright info.

import { useState } from 'react';
import { GitHubIcon, LinkedInIcon, UpworkIcon } from './Icons.jsx';


function Footer() {
  // State for newsletter form
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand column */}
          <div className="footer-brand">
            <h3>Shibumi</h3>
            <p>
              Handcrafted ceramics that bring the art of understated
              elegance to your daily rituals. Made with intention in
              Shigaraki, Japan.
            </p>
            <div className="footer-social">
              <a href="https://github.com/1Daniel5" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
                <GitHubIcon className="icon social-icon" />
              </a>
              <a href="https://www.linkedin.com/in/daniel-agono-05851a439" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                <LinkedInIcon className="icon social-icon" />
              </a>
              <a href="https://www.upwork.com/freelancers/~0120b22cb036cd839c?mp_source=share" aria-label="Upwork" target="_blank" rel="noopener noreferrer">
                <UpworkIcon className="icon social-icon" />
              </a>
            </div>
          </div>

          {/* Links columns */}
          <div className="footer-links">
            <div className="footer-column">
              <h4>Shop</h4>
              <ul>
                <li><a href="#products">All Collection</a></li>
                <li><a href="#products">Tableware</a></li>
                <li><a href="#products">Vases</a></li>
                <li><a href="#products">Tea Ceremony</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Company</h4>
              <ul>
                <li><a href="#about">Our Story</a></li>
                <li><a href="#about">Artisans</a></li>
                <li><a href="#blog">Journal</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Support</h4>
              <ul>
                <li><a href="#faq">FAQ</a></li>
                <li><a href="#!">Shipping</a></li>
                <li><a href="#!">Returns</a></li>
                <li><a href="#!">Care Guide</a></li>
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div className="footer-newsletter">
            <h4>Join Our Community</h4>
            <p>
              Subscribe for exclusive releases, studio stories, and
              mindful living inspiration.
            </p>
            {!subscribed ? (
              <form className="newsletter-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit">Subscribe</button>
              </form>
            ) : (
              <div className="newsletter-success active">
                <p>Welcome to the Shibumi community!</p>
              </div>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <p>&copy; 2026 Daniel.Dev. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#!">Privacy Policy</a>
            <a href="#!">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
