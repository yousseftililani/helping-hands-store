import { createContext, useContext, useState, useEffect } from "react";

// The cart is shared by many pages, so we keep it in a context.
const CartContext = createContext();

// Read the saved cart from the browser, or start with an empty one.
function loadCart() {
  const saved = localStorage.getItem("cart");
  if (saved) {
    return JSON.parse(saved);
  }
  return [];
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCart);

  // Every time the cart changes, save it, so a page refresh does not empty it.
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  function addToCart(product) {
    const found = cart.find((item) => item.id === product.id);

    if (found) {
      // already in the cart: add 1 to the quantity
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      // new item: add it with quantity 1
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  }

  function removeFromCart(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  let total = 0;
  let count = 0;
  for (const item of cart) {
    total = total + item.price * item.quantity;
    count = count + item.quantity;
  }

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart, total, count }}
    >
      {children}
    </CartContext.Provider>
  );
}

// A small helper so pages can write: const { cart } = useCart();
export function useCart() {
  return useContext(CartContext);
}
