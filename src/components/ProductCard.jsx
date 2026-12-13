import { useContext } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { CartContext } from "../context/CartContext.jsx";

// One product box. The product comes from the parent as a prop.
function ProductCard(props) {
  const { t } = useTranslation();
  const { addToCart } = useContext(CartContext);
  const product = props.product;

  return (
    <div className="card">
      <img src={product.image} alt={product.name} />

      <div className="card-text">
        <p className="category">{product.category}</p>
        <h3>{product.name}</h3>
        <p className="price">{product.price} TL</p>

        <button className="button" onClick={() => addToCart(product)}>
          {t("addToCart")}
        </button>{" "}
        <Link to={"/products/" + product.id} className="white-button">
          {t("details")}
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;
