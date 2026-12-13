import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ProductCard from "../components/ProductCard.jsx";
import { getProducts } from "../api.js";

function Home() {
  const { t } = useTranslation();
  const [products, setProducts] = useState([]);

  // Load the products once, when the page opens.
  useEffect(() => {
    getProducts().then((data) => setProducts(data));
  }, []);

  // Show only the first 3 products on the home page.
  const featured = products.slice(0, 3);

  return (
    <div>
      <section
        className="rounded text-white text-center py-16 px-4 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(31,42,92,0.75), rgba(31,42,92,0.75)), url(/images/banner.jpg)",
        }}
      >
        <h1 className="text-3xl font-bold mb-3">{t("heroTitle")}</h1>
        <p className="mb-6">{t("heroText")}</p>
        <Link
          to="/products"
          className="bg-white text-[#1f2a5c] font-bold px-6 py-3 rounded"
        >
          {t("shopNow")}
        </Link>
      </section>

      <h2 className="text-2xl font-bold text-[#1f2a5c] mt-8 mb-4">{t("featured")}</h2>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {featured.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Home;
