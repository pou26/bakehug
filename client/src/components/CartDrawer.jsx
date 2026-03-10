import { useCart } from "../context/CartContext";
import "../styles/Cart.css";

function CartDrawer({ onCheckout }) {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    removeFromCart,
    deleteFromCart,
    totalItems,
    totalAmount,
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="bh-cart-overlay"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer */}
      <div className="bh-cart-drawer">
        {/* Header */}
        <div className="bh-cart-header">
          <h2>
            Your Cart
            {totalItems > 0 && <span>{totalItems} items</span>}
          </h2>
          <button
            className="bh-cart-close"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        {/* Items */}
        {cartItems.length === 0 ? (
          <div className="bh-cart-empty">
            <span className="bh-cart-empty-icon">🍪</span>
            <p>Your cart is empty</p>
            <p>Add some treats to get started!</p>
          </div>
        ) : (
          <div className="bh-cart-items">
            {cartItems.map((item) => (
              <div className="bh-cart-item" key={item._id}>
                <img
                  className="bh-cart-item-img"
                  src={`${import.meta.env.VITE_API_URL}${item.image}`}
                  alt={item.name}
                />
                <div className="bh-cart-item-info">
                  <p className="bh-cart-item-name">{item.name}</p>
                  <p className="bh-cart-item-price">
                    ₹{item.price * item.quantity}
                  </p>
                </div>
                <div className="bh-cart-item-controls">
                  <button
                    className="bh-qty-btn"
                    onClick={() => removeFromCart(item._id)}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="bh-qty-num">{item.quantity}</span>
                  <button
                    className="bh-qty-btn"
                    onClick={() => addToCart(item)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                  <button
                    className="bh-cart-delete"
                    onClick={() => deleteFromCart(item._id)}
                    aria-label="Remove item"
                  >
                    🗑
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="bh-cart-footer">
            <div className="bh-cart-total-row">
              <span className="bh-cart-total-label">Total</span>
              <span className="bh-cart-total-amount">₹{totalAmount}</span>
            </div>
            <button
              className="bh-checkout-btn"
              onClick={() => {
                setIsCartOpen(false);
                onCheckout();
              }}
            >
              Proceed to Order →
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default CartDrawer;
