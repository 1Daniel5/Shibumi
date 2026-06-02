// =
// Products.js - THE PRODUCT COLLECTION SECTION
// =
// Shows filter buttons (All, Tableware, Vases, etc.)
// and a grid of product cards. Users can click "Add to Cart"
// and products get added to the shopping cart.

import { useState } from 'react';

// PRODUCT DATA// This is our "database" of products.
// Each product is an OBJECT with properties: id, name, price, category, image
const productsData = [
  { id: 1, name: 'Hana Tea Bowl', price: 68, category: 'tea', image: './images/product-1.jpg' },
  { id: 2, name: 'Kaze Ceramic Vase', price: 124, category: 'vases', image: './images/product-2.jpg' },
  { id: 3, name: 'Tsuki Dinner Plate', price: 45, category: 'tableware', image: './images/product-3.jpg' },
  { id: 4, name: 'Yama Coffee Mug', price: 38, category: 'kitchen', image: './images/product-4.jpg' },
  { id: 5, name: 'Sakura Bud Vase', price: 52, category: 'vases', image: './images/product-5.jpg' },
  { id: 6, name: 'Mizu Serving Bowl', price: 89, category: 'tableware', image: './images/product-6.jpg' },
  { id: 7, name: 'Asa Pour-Over Dripper', price: 76, category: 'kitchen', image: './images/product-7.jpg' },
  { id: 8, name: 'En Condiment Set', price: 58, category: 'tableware', image: './images/product-8.jpg' },
];

// Filter categories
const categories = [
  { key: 'all', label: 'All' },
  { key: 'tableware', label: 'Tableware' },
  { key: 'vases', label: 'Vases' },
  { key: 'tea', label: 'Tea Ceremony' },
  { key: 'kitchen', label: 'Kitchen' },
];

function Products({ onAddToCart }) {
  // STATE// activeFilter tracks which category is currently selected
  // Default is 'all' (show everything)
  const [activeFilter, setActiveFilter] = useState('all');

  // FILTER LOGIC// If 'all' is selected, show all products.
  // Otherwise, only show products matching the selected category.
  const filteredProducts =
    activeFilter === 'all'
      ? productsData
      : productsData.filter((p) => p.category === activeFilter);

  return (
    <section className="products" id="products">
      <div className="container">
        {/* Header */}
        <div className="products-header">
          <span className="section-tag">Our Collection</span>
          <h2 className="section-title">Pieces for Mindful Living</h2>
          <p className="products-desc">
            Each item in our collection is designed to bring serenity
            and intention to your daily rituals. From morning coffee
            to evening tea, our ceramics transform ordinary moments
            into mindful experiences.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="products-filter">
          {categories.map((cat) => (
            <button
              key={cat.key}
              className={`filter-btn ${activeFilter === cat.key ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat.key)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// =
// ProductCard - A single product in the grid
// =
// This is a small component inside Products.
// It shows the image, name, price, and an "Add to Cart" button.
function ProductCard({ product, onAddToCart }) {
  // Track if the button was just clicked (to show "Added!" feedback)
  const [added, setAdded] = useState(false);

  const handleClick = () => {
    onAddToCart(product);  // Tell parent to add this product
    setAdded(true);         // Show "Added" state

    // After 2 seconds, reset the button text
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        {/* Overlay appears on hover */}
        <div className="product-overlay">
          <button
            className={`product-add ${added ? 'added' : ''}`}
            onClick={handleClick}
          >
            {added ? 'Added to Cart ✓' : 'Add to Cart'}
          </button>
        </div>
      </div>
      <div className="product-info">
        <div className="product-name">{product.name}</div>
        <div className="product-price">${product.price}</div>
      </div>
    </div>
  );
}

export default Products;
