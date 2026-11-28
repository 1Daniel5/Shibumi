// =
// FullscreenMenu.js - THE FULLSCREEN NAVIGATION MENU
// =
// This slides in from the right when you click the hamburger menu.
// It covers the entire screen with links.

import { GitHubIcon, LinkedInIcon, UpworkIcon } from './Icons.jsx';

function FullscreenMenu({ isOpen, onClose }) {
  // Array of menu items - makes it easy to add/remove links
  const menuLinks = [
    { href: '#hero', label: 'Home' },
    { href: '#products', label: 'Collection' },
    { href: '#about', label: 'Our Story' },
    { href: '#blog', label: 'Journal' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    // The 'active' class controls whether the menu is visible
    // We add/remove it based on the isOpen prop
    <div className={`fullscreen-menu ${isOpen ? 'active' : ''}`}>
      {/* Background image on the right half */}
      <div className="menu-bg">
        <img src="./images/menu-bg.jpg" alt="" />
      </div>

      {/* Content on the left half */}
      <div className="menu-content">
        {/* Navigation links */}
        <div className="menu-links">
          {menuLinks.map((link) => (
            <a
              key={link.href}  // React needs a unique key for each item in a list
              href={link.href}
              className="menu-link"
              onClick={onClose}  // Close menu when a link is clicked
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Search input */}
        <div className="menu-search">
          <input
            type="text"
            placeholder="Search our collection..."
            className="menu-search-input"
          />
        </div>

        {/* Social media icons */}
        <div className="menu-social">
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
    </div>
  );
}

export default FullscreenMenu;
