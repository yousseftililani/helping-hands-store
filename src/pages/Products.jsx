import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import ProductCard from "../components/ProductCard.jsx";
import { getProducts } from "../api.js";

function Products() {
  const { t } = useTranslation();
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    getProducts().then((data) => {
      setProducts(data);
    });
  }, []);

  // Make the list of category buttons (no repeats).
  const categories = ["All"];
  for (const product of products) {
    if (categories.includes(product.category) === false) {
      categories.push(product.category);
    }
  }

  // Keep only the products that match the search and the category.
  const shownProducts = [];
  for (const product of products) {
    const nameMatches = product.name.toLowerCase().includes(search.toLowerCase());
    const categoryMatches = category === "All" || product.category === category;

    if (nameMatches && categoryMatches) {
      shownProducts.push(product);
    }
  }

  return (
    <div>
      <h1>{t("allProducts")}</h1>

      <input
        type="text"
        className="field"
        placeholder={t("search")}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div>
        {categories.map((name) => (
          <button
            key={name}
            className={category === name ? "category-button selected" : "category-button"}
            onClick={() => setCategory(name)}
          >
            {name === "All" ? t("all") : name}
          </button>
        ))}
      </div>

      <div className="grid">
        {shownProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Products;
