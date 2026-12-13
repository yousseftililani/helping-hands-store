import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import ProductCard from "../components/ProductCard.jsx";
import { getProducts } from "../api.js";

function Products() {
  const { t } = useTranslation();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    getProducts().then((data) => {
      setProducts(data);
      setLoading(false);
    });
  }, []);

  // Make a list of categories with no repeats, for the buttons.
  const categories = ["All"];
  for (const product of products) {
    if (!categories.includes(product.category)) {
      categories.push(product.category);
    }
  }

  // Keep only the products that match the search and the category.
  const shown = products.filter((product) => {
    const matchSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "All" || product.category === category;
    return matchSearch && matchCategory;
  });

  if (loading) {
    return <p>{t("loading")}</p>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#1f2a5c] mb-4">{t("allProducts")}</h1>

      <input
        type="text"
        placeholder={t("search")}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-2 border rounded mb-3 bg-white"
      />

      <div className="flex flex-wrap gap-2 mb-5">
        {categories.map((name) => (
          <button
            key={name}
            onClick={() => setCategory(name)}
            className={
              category === name
                ? "px-3 py-1 rounded bg-[#1f2a5c] text-white"
                : "px-3 py-1 rounded bg-white border"
            }
          >
            {name === "All" ? t("all") : name}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {shown.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Products;
