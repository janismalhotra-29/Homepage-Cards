import { createContext, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    const found = cartItems.find(i => i.id === product.id);
    if (found) {
      setCartItems(cartItems.map(i =>
        i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
      ));
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  const updateQty = (id, qty) => {
    if (qty < 1) return;
    setCartItems(cartItems.map(i =>
      i.id === id ? { ...i, quantity: qty } : i
    ));
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter(i => i.id !== id));
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, updateQty, removeItem }}>
      {children}
    </CartContext.Provider>
  );
}
