import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ProductCard from "../components/ProductCard.jsx";
import { getProducts } from "../api.js";

function Home() {
  const { t } = useTranslation();
  const [products, setProducts] = useState([]);

  // Get the products from the backend once, when the page opens.
  useEffect(() => {
    getProducts().then((data) => {
      setProducts(data);
    });
  }, []);

  // Show only the first 3 products.
  const featured = products.slice(0, 3);

  return (
    <div>
      <div className="banner">
        <div className="banner-text">
          <h1>{t("heroTitle")}</h1>
          <p>{t("heroText")}</p>
          <br />
          <Link to="/products" className="white-button">
            {t("shopNow")}
          </Link>
        </div>
      </div>

      <h2>{t("featured")}</h2>

      <div className="grid">
        {featured.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Home;
