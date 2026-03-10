import { useCart } from "../context/CartContext";

function CartIcon() {
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <button
      onClick={() => setIsCartOpen(true)}
      aria-label="Open cart"
      style={{
        position: "relative",
        background: "transparent",
        border: "1.5px solid rgba(74,47,35,0.2)",
        borderRadius: "50px",
        padding: "8px 16px",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: "6px",
        fontSize: "14px",
        fontWeight: "500",
        color: "var(--choco-dark)",
        transition: "all 0.2s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "var(--choco-dark)";
        e.currentTarget.style.color = "var(--cream-bg)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "transparent";
        e.currentTarget.style.color = "var(--choco-dark)";
      }}
    >
      🛒
      {totalItems > 0 && (
        <span
          style={{
            background: "var(--accent)",
            color: "#fff",
            borderRadius: "100px",
            fontSize: "11px",
            fontWeight: "700",
            padding: "1px 7px",
            minWidth: "20px",
            textAlign: "center",
          }}
        >
          {totalItems}
        </span>
      )}
    </button>
  );
}

export default CartIcon;
