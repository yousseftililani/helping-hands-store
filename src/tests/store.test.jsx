import { describe, test, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import "../i18n.js";
import { CartProvider, useCart } from "../context/CartContext.jsx";
import ProductCard from "../components/ProductCard.jsx";
import Products from "../pages/Products.jsx";

const coat = { id: "1", name: "Winter Coat", category: "Clothes", price: 450, image: "/images/winter.jpg" };
const books = { id: "2", name: "School Book Set", category: "Books", price: 150, image: "/images/books.jpg" };

// A tiny component that shows the cart numbers, so the tests can read them.
function CartInfo() {
  const { count, total } = useCart();
  return <p>count:{count} total:{total}</p>;
}

// Puts a component inside the router and the cart, like in main.jsx.
function renderWithShop(component) {
  return render(
    <MemoryRouter>
      <CartProvider>
        {component}
        <CartInfo />
      </CartProvider>
    </MemoryRouter>
  );
}

afterEach(() => {
  cleanup();
  localStorage.clear(); // start every test with an empty cart
  vi.restoreAllMocks();
});

// UNIT TEST - one component on its own
describe("ProductCard", () => {
  test("shows the product name, price and a link to its page", () => {
    renderWithShop(<ProductCard product={coat} />);

    expect(screen.getByText("Winter Coat")).toBeInTheDocument();
    expect(screen.getByText("450 TL")).toBeInTheDocument();
    expect(screen.getByText("Details")).toHaveAttribute("href", "/products/1");
  });
});

// INTEGRATION TESTS - the card and the cart context working together
describe("Cart", () => {
  test("adding the same product twice makes quantity 2", () => {
    renderWithShop(<ProductCard product={coat} />);

    fireEvent.click(screen.getByText("Add to Cart"));
    fireEvent.click(screen.getByText("Add to Cart"));

    expect(screen.getByText("count:2 total:900")).toBeInTheDocument();
  });

  test("adds up the total of different products", () => {
    renderWithShop(
      <>
        <ProductCard product={coat} />
        <ProductCard product={books} />
      </>
    );

    const buttons = screen.getAllByText("Add to Cart");
    fireEvent.click(buttons[0]);
    fireEvent.click(buttons[1]);

    expect(screen.getByText("count:2 total:600")).toBeInTheDocument();
  });
});

// INTEGRATION TEST - the Products page with a fake backend
describe("Products page", () => {
  test("loads products and filters them with the search box", async () => {
    // Pretend to be json-server, so the test does not need the real server.
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      json: () => Promise.resolve([coat, books]),
    });

    renderWithShop(<Products />);

    expect(await screen.findByText("Winter Coat")).toBeInTheDocument();
    expect(screen.getByText("School Book Set")).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText("Search products..."), {
      target: { value: "coat" },
    });

    expect(screen.getByText("Winter Coat")).toBeInTheDocument();
    expect(screen.queryByText("School Book Set")).not.toBeInTheDocument();
  });
});
