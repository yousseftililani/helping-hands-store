import { test, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { useContext } from "react";
import "../i18n.js";
import { CartProvider, CartContext } from "../context/CartContext.jsx";
import ProductCard from "../components/ProductCard.jsx";
import Products from "../pages/Products.jsx";

// Two products we use in the tests.
const coat = { id: "1", name: "Winter Coat", category: "Clothes", price: 450, image: "/images/winter.jpg" };
const books = { id: "2", name: "School Book Set", category: "Books", price: 150, image: "/images/books.jpg" };

// A small component that writes the cart numbers, so the test can read them.
function CartInfo() {
  const { count, total } = useContext(CartContext);
  return <p>count:{count} total:{total}</p>;
}

// After each test: remove the page and empty the saved cart.
afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.restoreAllMocks();
});

// UNIT TEST: one component on its own
test("ProductCard shows the name, the price and a link", () => {
  render(
    <MemoryRouter>
      <CartProvider>
        <ProductCard product={coat} />
      </CartProvider>
    </MemoryRouter>
  );

  expect(screen.getByText("Winter Coat")).toBeInTheDocument();
  expect(screen.getByText("450 TL")).toBeInTheDocument();
  expect(screen.getByText("Details")).toHaveAttribute("href", "/products/1");
});

// INTEGRATION TEST: ProductCard and the cart together
test("adding the same product twice makes the quantity 2", () => {
  render(
    <MemoryRouter>
      <CartProvider>
        <ProductCard product={coat} />
        <CartInfo />
      </CartProvider>
    </MemoryRouter>
  );

  fireEvent.click(screen.getByText("Add to Cart"));
  fireEvent.click(screen.getByText("Add to Cart"));

  expect(screen.getByText("count:2 total:900")).toBeInTheDocument();
});

// INTEGRATION TEST: two different products
test("the total adds up two different products", () => {
  render(
    <MemoryRouter>
      <CartProvider>
        <ProductCard product={coat} />
        <ProductCard product={books} />
        <CartInfo />
      </CartProvider>
    </MemoryRouter>
  );

  const buttons = screen.getAllByText("Add to Cart");
  fireEvent.click(buttons[0]);
  fireEvent.click(buttons[1]);

  expect(screen.getByText("count:2 total:600")).toBeInTheDocument();
});

// INTEGRATION TEST: the Products page with a fake backend
test("the Products page loads products and the search works", async () => {
  // A fake fetch, so the test does not need json-server to be running.
  vi.spyOn(window, "fetch").mockResolvedValue({
    json: () => Promise.resolve([coat, books]),
  });

  render(
    <MemoryRouter>
      <CartProvider>
        <Products />
      </CartProvider>
    </MemoryRouter>
  );

  // findByText waits until the products arrive
  expect(await screen.findByText("Winter Coat")).toBeInTheDocument();
  expect(screen.getByText("School Book Set")).toBeInTheDocument();

  fireEvent.change(screen.getByPlaceholderText("Search products..."), {
    target: { value: "coat" },
  });

  expect(screen.getByText("Winter Coat")).toBeInTheDocument();
  expect(screen.queryByText("School Book Set")).not.toBeInTheDocument();
});
