import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";

function Cart() {
  const { t } = useTranslation();
  const { cart, removeFromCart, clearCart, total } = useCart();
  const [ordered, setOrdered] = useState(false);

  function checkout() {
    clearCart();
    setOrdered(true);
  }

  if (ordered) {
    return <p className="bg-white p-6 rounded text-green-700 font-bold">{t("thanks")}</p>;
  }

  if (cart.length === 0) {
    return <p className="bg-white p-6 rounded">{t("emptyCart")}</p>;
  }

  return (
    <div className="bg-white rounded shadow p-6">
      <h1 className="text-2xl font-bold text-[#1f2a5c] mb-4">{t("cart")}</h1>

      <table className="w-full text-start">
        <thead>
          <tr className="border-b">
            <th className="py-2 text-start">{t("product")}</th>
            <th className="text-start">{t("price")}</th>
            <th className="text-start">{t("quantity")}</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {cart.map((item) => (
            <tr key={item.id} className="border-b">
              <td className="py-2">{item.name}</td>
              <td>{item.price} TL</td>
              <td>{item.quantity}</td>
              <td>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-600"
                  aria-label={t("remove")}
                >
                  <Trash2 size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="text-xl font-bold mt-4">
        {t("total")}: {total} TL
      </p>

      <button onClick={checkout} className="mt-4 bg-[#1f2a5c] text-white px-6 py-3 rounded">
        {t("checkout")}
      </button>
    </div>
  );
}

export default Cart;
