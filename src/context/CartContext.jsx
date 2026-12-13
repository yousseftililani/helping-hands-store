import { createContext, useState, useEffect } from "react";

// The cart is used by many pages, so we keep it in a context.
export const CartContext = createContext();

// Get the saved cart from the browser. If there is none, start with an empty list.
let savedCart = [];
if (localStorage.getItem("cart")) {
  savedCart = JSON.parse(localStorage.getItem("cart"));
}

export function CartProvider(props) {
  const [cart, setCart] = useState(savedCart);

  // Save the cart every time it changes, so a page refresh does not empty it.
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  function addToCart(product) {
    const newCart = [];
    let found = false;

    for (const item of cart) {
      if (item.id === product.id) {
        // this product is already in the cart: add 1 to the quantity
        newCart.push({ id: item.id, name: item.name, price: item.price, quantity: item.quantity + 1 });
        found = true;
      } else {
        newCart.push(item);
      }
    }

    // this product is not in the cart yet: add it with quantity 1
    if (found === false) {
      newCart.push({ id: product.id, name: product.name, price: product.price, quantity: 1 });
    }

    setCart(newCart);
  }

  function removeFromCart(id) {
    const newCart = [];
    for (const item of cart) {
      if (item.id !== id) {
        newCart.push(item);
      }
    }
    setCart(newCart);
  }

  function clearCart() {
    setCart([]);
  }

  // Work out the total price and the number of items.
  let total = 0;
  let count = 0;
  for (const item of cart) {
    total = total + item.price * item.quantity;
    count = count + item.quantity;
  }

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, total, count }}>
      {props.children}
    </CartContext.Provider>
  );
}
