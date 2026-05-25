// =
// Navbar.js - THE TOP NAVIGATION BAR
// =
// This component shows the logo and action buttons at the top.
// It changes style when you scroll down (becomes white with shadow).

import { SearchIcon, CartIcon, MenuIcon } from './Icons.jsx';

// =
// THE NAVBAR COMPONENT
// =
// We receive "props" (properties) from the parent App component:
// - isScrolled: boolean (true if user scrolled down)
// - cartCount: number (how many items in cart)
// - onMenuToggle: function (tells App to open/close menu)
// - onCartToggle: function (tells App to open cart)
function Navbar({ isScrolled, cartCount, onMenuToggle, onCartToggle }) {
  return (
    // The nav element gets different CSS classes based on isScrolled
    // If scrolled, it gets 'scrolled' class which adds white background
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        {/* Logo - clicking it scrolls to top */}
        <a href="#hero" className="nav-logo">
          Shibumi
        </a>

        {/* Right side buttons */}
        <div className="nav-actions">
          {/* Search button - uses emoji as icon */}
          <button className="nav-btn" aria-label="Search" type="button">
            <SearchIcon className="icon nav-icon" />
          </button>

          {/* Cart button - shows item count badge */}
          <button
            className="nav-btn cart-btn"
            onClick={onCartToggle}
            aria-label="Cart"
            type="button"
          >
            <CartIcon className="icon nav-icon" />
            {/* Only show count badge if there are items */}
            {cartCount > 0 && (
              <span className="cart-count">{cartCount}</span>
            )}
          </button>

          {/* Menu hamburger button */}
          <button
            className="nav-btn menu-btn"
            onClick={onMenuToggle}
            aria-label="Menu"
            type="button"
          >
            <MenuIcon className="icon nav-icon" />
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
