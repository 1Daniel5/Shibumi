// =
// CartSidebar.js - THE SHOPPING CART SIDEBAR
// =
// This slides in from the right showing items in the cart.
// Users can change quantities or remove items.

import { CloseIcon, TrashIcon } from './Icons.jsx';


function CartSidebar({
  isOpen,        // Boolean: is cart visible?
  cart,          // Array: items in cart
  total,         // Number: total price
  onClose,       // Function: close the cart
  onRemove,      // Function: remove an item
  onUpdateQuantity, // Function: change item quantity
}) {
  return (
    <>
      {/* Overlay - dark background behind cart */}
      {/* The 'active' class makes it visible */}
      <div
        className={`cart-overlay ${isOpen ? 'active' : ''}`}
        onClick={onClose}  // Clicking overlay closes cart
      />

      {/* The actual cart sidebar */}
      <div className={`cart-sidebar ${isOpen ? 'active' : ''}`}>
        {/* Header with title and close button */}
        <div className="cart-header">
          <h3>Shibumi</h3>
          <button className="cart-close" onClick={onClose} aria-label="Close cart" type="button">
            <CloseIcon className="icon cart-close-icon" />
          </button>
        </div>

        {/* Cart body - shows items or empty message */}
        <div className="cart-body">
          {cart.length === 0 ? (
            // If cart is empty, show this message
            <p className="cart-empty">Your cart is empty</p>
          ) : (
            // Otherwise, map through each item and show it
            cart.map((item) => (
              <div key={item.id} className="cart-item">
                {/* Product image */}
                <div className="cart-item-image">
                  <img src={item.image} alt={item.name} />
                </div>

                {/* Product details */}
                <div className="cart-item-details">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-price">${item.price}</div>

                  {/* Quantity controls */}
                  <div className="cart-item-actions">
                    <div className="cart-item-qty">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    {/* Remove button */}
                    <button
                      className="cart-item-remove"
                      onClick={() => onRemove(item.id)}
                      aria-label="Remove item"
                      type="button"
                    >
                      <TrashIcon className="icon cart-item-remove-icon" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer - only shows if cart has items */}
        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total</span>
              <span>${total}</span>
            </div>
            <button className="cart-checkout">Proceed to Checkout</button>
            <button className="cart-continue" onClick={onClose}>
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default CartSidebar;
