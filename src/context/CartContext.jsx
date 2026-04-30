import { createContext, useContext, useReducer, useEffect } from "react";

const CartContext = createContext(null);

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const { product, quantity, color, size } = action.payload;
      const key = `${product.id}-${color}-${size}`;
      const existing = state.find((i) => i.key === key);
      if (existing) {
        return state.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...state, { key, product, quantity, color, size }];
    }
    case "REMOVE":
      return state.filter((i) => i.key !== action.payload);
    case "UPDATE_QTY":
      return state.map((i) =>
        i.key === action.payload.key
          ? { ...i, quantity: Math.max(1, action.payload.quantity) }
          : i
      );
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

function loadCart() {
  try {
    const raw = localStorage.getItem("safsa_cart");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, [], loadCart);

  useEffect(() => {
    localStorage.setItem("safsa_cart", JSON.stringify(items));
  }, [items]);

  const addToCart = (product, quantity = 1, color = null, size = null) =>
    dispatch({ type: "ADD", payload: { product, quantity, color, size } });

  const removeFromCart = (key) => dispatch({ type: "REMOVE", payload: key });

  const updateQuantity = (key, quantity) =>
    dispatch({ type: "UPDATE_QTY", payload: { key, quantity } });

  const clearCart = () => dispatch({ type: "CLEAR" });

  const cartCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = items.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, cartTotal }}
    >
      {children}
    </CartContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
