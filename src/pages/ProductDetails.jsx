import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useCart } from "../context/CartContext.jsx";
import { getProduct } from "../api.js";

function ProductDetails() {
  const { t } = useTranslation();
  const { id } = useParams(); // the id from the address, e.g. /products/3
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);

  // Load this product again every time the id changes.
  useEffect(() => {
    getProduct(id).then((data) => setProduct(data));
  }, [id]);

  if (product === null) {
    return <p>{t("loading")}</p>;
  }

  return (
    <div>
      <Link to="/products" className="text-[#1f2a5c] underline">
        {t("back")}
      </Link>

      <div className="bg-white rounded shadow mt-4 grid md:grid-cols-2">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />

        <div className="p-6 flex flex-col gap-3">
          <p className="text-gray-500">{product.category}</p>
          <h1 className="text-3xl font-bold text-[#1f2a5c]">{product.name}</h1>
          <p>{product.description}</p>
          <p className="text-2xl font-bold">{product.price} TL</p>
          <p className="text-green-700">
            {t("inStock")}: {product.stock}
          </p>
          <button
            onClick={() => addToCart(product)}
            className="bg-[#1f2a5c] text-white py-3 rounded"
          >
            {t("addToCart")}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
