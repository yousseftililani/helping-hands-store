import { useState, useContext } from "react";
import { useTranslation } from "react-i18next";
import { Trash2 } from "lucide-react";
import { CartContext } from "../context/CartContext.jsx";

function Cart() {
  const { t } = useTranslation();
  const { cart, removeFromCart, clearCart, total } = useContext(CartContext);
  const [ordered, setOrdered] = useState(false);

  function checkout() {
    clearCart();
    setOrdered(true);
  }

  // After checkout, show a thank-you message.
  if (ordered) {
    return <p className="box green">{t("thanks")}</p>;
  }

  if (cart.length === 0) {
    return <p className="box">{t("emptyCart")}</p>;
  }

  return (
    <div className="box">
      <h1>{t("cart")}</h1>

      <table>
        <thead>
          <tr>
            <th>{t("product")}</th>
            <th>{t("price")}</th>
            <th>{t("quantity")}</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {cart.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.price} TL</td>
              <td>{item.quantity}</td>
              <td>
                <button className="red-button" title={t("remove")} onClick={() => removeFromCart(item.id)}>
                  <Trash2 size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>
        {t("total")}: {total} TL
      </h2>

      <button className="button" onClick={checkout}>
        {t("checkout")}
      </button>
    </div>
  );
}

export default Cart;
