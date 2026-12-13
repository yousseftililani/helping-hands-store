import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useCart } from "../context/CartContext.jsx";

// One product box. It gets the product from its parent as a prop.
function ProductCard({ product }) {
  const { t } = useTranslation();
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded shadow overflow-hidden flex flex-col">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-44 object-cover"
      />

      <div className="p-4 flex flex-col gap-2 flex-1">
        <p className="text-sm text-gray-500">{product.category}</p>
        <h3 className="text-lg font-bold text-[#1f2a5c]">{product.name}</h3>
        <p className="font-bold">{product.price} TL</p>

        <div className="mt-auto flex gap-2">
          <button
            onClick={() => addToCart(product)}
            className="flex-1 bg-[#1f2a5c] text-white py-2 rounded"
          >
            {t("addToCart")}
          </button>
          <Link
            to={"/products/" + product.id}
            className="flex-1 text-center border border-[#1f2a5c] text-[#1f2a5c] py-2 rounded"
          >
            {t("details")}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
