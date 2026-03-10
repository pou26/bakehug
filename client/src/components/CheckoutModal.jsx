import { useState } from "react";
import { useCart } from "../context/CartContext";
import "../styles/Checkout.css";

// Your WhatsApp business number (with country code, no + or spaces)
const WHATSAPP_NUMBER = "8101299282"; // ← replace with your number

function CheckoutModal({ onClose }) {
  const { cartItems, totalAmount, clearCart } = useCart();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    note: "",
    paymentMethod: "cod",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    // Basic validation
    if (!form.name.trim()) return setError("Please enter your name.");
    if (!form.phone.trim() || form.phone.length < 10)
      return setError("Please enter a valid phone number.");
    if (!form.address.trim()) return setError("Please enter your delivery address.");

    setError("");
    setLoading(true);

    try {
      // 1. Save order to backend
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: {
            name: form.name,
            phone: form.phone,
            address: form.address,
          },
          items: cartItems.map((i) => ({
            productId: i._id,
            name: i.name,
            price: i.price,
            quantity: i.quantity,
            image: i.image,
          })),
          totalAmount,
          paymentMethod: form.paymentMethod,
          note: form.note,
        }),
      });

      if (!res.ok) throw new Error("Failed to save order");

      const data = await res.json();

      // 2. Build WhatsApp message with full order details
      const itemsList = cartItems
        .map((i) => `  • ${i.name} × ${i.quantity} — ₹${i.price * i.quantity}`)
        .join("\n");

      const message = `
🍪 *New BakeHug Order!*

*Order ID:* #${data.orderId?.toString().slice(-6).toUpperCase()}

👤 *Customer Details*
Name: ${form.name}
Phone: ${form.phone}
Address: ${form.address}

🛒 *Order Items*
${itemsList}

💰 *Total: ₹${totalAmount}*
💳 Payment: ${form.paymentMethod === "cod" ? "Cash on Delivery" : "UPI"}
${form.note ? `\n📝 Note: ${form.note}` : ""}

Please confirm my order. Thank you! 🙏
`.trim();

      // 3. Redirect to WhatsApp
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, "_blank");

      // 4. Clear cart and close
      clearCart();
      onClose();
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bh-checkout-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="bh-checkout-modal">

        {/* Header */}
        <div className="bh-checkout-modal-header">
          <div>
            <h2>Complete Your Order</h2>
            <p>Fill in your details and we'll confirm on WhatsApp</p>
          </div>
          <button className="bh-modal-close" onClick={onClose}>✕</button>
        </div>

        {/* Order Summary */}
        <div className="bh-checkout-summary">
          <h3>Order Summary</h3>
          {cartItems.map((item) => (
            <div className="bh-summary-item" key={item._id}>
              <span>{item.name} × {item.quantity}</span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}
          <div className="bh-summary-divider" />
          <div className="bh-summary-total">
            <span>Total</span>
            <span>₹{totalAmount}</span>
          </div>
        </div>

        {/* Form */}
        <div className="bh-checkout-form">
          <h3>Delivery Details</h3>

          <div className="bh-form-group">
            <label>Full Name *</label>
            <input
              type="text"
              name="name"
              placeholder="Your full name"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="bh-form-group">
            <label>Phone Number *</label>
            <input
              type="tel"
              name="phone"
              placeholder="10-digit mobile number"
              value={form.phone}
              onChange={handleChange}
              maxLength={10}
            />
          </div>

          <div className="bh-form-group">
            <label>Delivery Address *</label>
            <textarea
              name="address"
              placeholder="House no., street, area, city, pincode"
              value={form.address}
              onChange={handleChange}
            />
          </div>

          <div className="bh-form-group">
            <label>Payment Method</label>
            <div className="bh-payment-options">
              <button
                className={`bh-payment-option ${form.paymentMethod === "cod" ? "selected" : ""}`}
                onClick={() => setForm((p) => ({ ...p, paymentMethod: "cod" }))}
              >
                💵 Cash on Delivery
              </button>
              <button
                className={`bh-payment-option ${form.paymentMethod === "upi" ? "selected" : ""}`}
                onClick={() => setForm((p) => ({ ...p, paymentMethod: "upi" }))}
              >
                📱 UPI
              </button>
            </div>
          </div>

          <div className="bh-form-group">
            <label>Special Note (optional)</label>
            <input
              type="text"
              name="note"
              placeholder="Any special instructions?"
              value={form.note}
              onChange={handleChange}
            />
          </div>

          {error && (
            <p style={{ color: "#c0392b", fontSize: "13px", margin: 0 }}>
              ⚠️ {error}
            </p>
          )}

          <button
            className="bh-place-order-btn"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Placing Order..." : "Place Order on WhatsApp 🍪"}
          </button>

          <p className="bh-whatsapp-note">
            Your order will be saved and you'll be redirected to WhatsApp to confirm with us directly.
          </p>
        </div>
      </div>
    </div>
  );
}

export default CheckoutModal;
