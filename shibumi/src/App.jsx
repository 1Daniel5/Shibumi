// App.js puts all sections together.

// Bring in React and useState - a React tool
// useState makes data that changes and updates the screen!
import { useState, useEffect } from 'react';

// Bring in all section parts (we make these later)
// Each is like a building block
import Navbar from './components/Navbar.jsx';
import FullscreenMenu from './components/FullscreenMenu.jsx';
import CartSidebar from './components/CartSidebar.jsx';
import Hero from './components/Hero.jsx';
import Subhero from './components/Subhero.jsx';
import Process from './components/Process.jsx';
import Products from './components/Products.jsx';
import Features from './components/Features.jsx';
import Blog from './components/Blog.jsx';
import FAQ from './components/FAQ.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

// Bring in our styles
import './App.css';

// THE APP COMPONENT
// This is a funtion component - new way in React.
// Just a JS funtion that returns HTML-like stuff.
function App() {

  // STATE VARIABLES
  // useState gives 2 things:
  // 1. Current value (like isMenuOpen)
  // 2. Function to change it (like setIsMenuOpen)
  // Calling setter makes React redraw!

  // isMenuOpen checks if full menu shows
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // isCartOpen checks if cart side shows
  const [isCartOpen, setIsCartOpen] = useState(false);

  // cart is array of items user added
  // Starts empty []
  const [cart, setCart] = useState([]);

  // isScrolled checks if we scrolled down
  // (changes navbar look)
  const [isScrolled, setIsScrolled] = useState(false);

  // USEEFFECT - SCROLL LISTENER
  // useEffect does extra stuff - like listening to events.
  // Empty [] means run once at start
  useEffect(() => {
    // Runs when user scrolls
    const handleScroll = () => {
      // If scrolled >100px, set isScrolled true
      if (window.scrollY > 100) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    // Add scroll listener
    window.addEventListener('scroll', handleScroll);

    // CLEANUP: Remove listener when done
    // Stops memory leaks!
    return () => window.removeEventListener('scroll', handleScroll);
  }, []); // Empty = run once

  // USEEFFECT - SCROLL ANIMATIONS
  // Watches elements entering view and adds CSS class
  useEffect(() => {
    // Make IntersectionObserver - watches elements
    // Says when they enter/leave screen
    const observer = new IntersectionObserver(
      (entries) => {
        // For each watched element...
        entries.forEach((entry) => {
          // If on screen, add 'visible' class
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 } // Trigger at 10% visible
    );

    // Find sections and watch them
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
      section.classList.add('animate-on-scroll');
      observer.observe(section);
    });

    // Cleanup: stop watching when done
    return () => observer.disconnect();
  }, []);

  // CART FUNCTIONS
  // These change the cart data.
  // Using setCart() makes React update auto!

  // Add product to cart
  const addToCart = (product) => {
    setCart((prevCart) => {
      // Check if product already in cart
      const existingItem = prevCart.find((item) => item.id === product.id);

      if (existingItem) {
        // If yes, add 1 to quantity
        // Use .map() for new array (don't change state direct!)
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // If new, add with quantity 1
        // ... copies all from product
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
    // Open cart so user sees it
    setIsCartOpen(true);
  };

  // Remove product from cart
  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  // Change item quantity (+1 or -1)
  const updateQuantity = (productId, change) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.id === productId) {
            return { ...item, quantity: item.quantity + change };
          }
          return item;
        })
        .filter((item) => item.quantity > 0); // Remove if 0
    });
  };

  // Get total price of items
  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Get total number of items
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // RENDER THE APP
  // Return JSX - looks like HTML but is JS!
  // Components get "props" - data passed to them
  return (
    <div className="App">
      {/* Nav bar - always at top */}
      <Navbar
        isScrolled={isScrolled}
        cartCount={cartCount}
        onMenuToggle={() => setIsMenuOpen(!isMenuOpen)}
        onCartToggle={() => setIsCartOpen(true)}
      />

      {/* Full menu - slides from right */}
      <FullscreenMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />

      {/* Cart sidebar - slides from right */}
      <CartSidebar
        isOpen={isCartOpen}
        cart={cart}
        total={cartTotal}
        onClose={() => setIsCartOpen(false)}
        onRemove={removeFromCart}
        onUpdateQuantity={updateQuantity}
      />

      {/* Main sections */}
      <main>
        <Hero />
        <Subhero />
        <Process />
        <Products onAddToCart={addToCart} />
        <Features />
        <Blog />
        <FAQ />
        <About />
        <Contact />
      </main>

      {/* Footer at bottom */}
      <Footer />
    </div>
  );
}

// Export App so others can use it
export default App;
