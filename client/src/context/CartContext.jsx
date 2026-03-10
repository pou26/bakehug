import { createContext, useContext, useState, useCallback } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Add item or increase qty
  const addToCart = useCallback((product) => {
    setCartItems((prev) => {
      const exists = prev.find((i) => i._id === product._id);
      if (exists) {
        return prev.map((i) =>
          i._id === product._id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  }, []);

  // Remove one quantity
  const removeFromCart = useCallback((productId) => {
    setCartItems((prev) => {
      const exists = prev.find((i) => i._id === productId);
      if (exists?.quantity === 1) {
        return prev.filter((i) => i._id !== productId);
      }
      return prev.map((i) =>
        i._id === productId ? { ...i, quantity: i.quantity - 1 } : i
      );
    });
  }, []);

  // Delete item completely
  const deleteFromCart = useCallback((productId) => {
    setCartItems((prev) => prev.filter((i) => i._id !== productId));
  }, []);

  // Clear entire cart
  const clearCart = useCallback(() => setCartItems([]), []);

  const totalItems = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const totalAmount = cartItems.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        deleteFromCart,
        clearCart,
        totalItems,
        totalAmount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
