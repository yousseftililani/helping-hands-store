import { useState, useEffect, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { CartContext } from "../context/CartContext.jsx";
import { getProduct } from "../api.js";

function ProductDetails() {
  const { t } = useTranslation();
  const { addToCart } = useContext(CartContext);
  const { id } = useParams(); // the id in the address, for example /products/3
  const [product, setProduct] = useState(null);

  // Get this product. Run again if the id changes.
  useEffect(() => {
    getProduct(id).then((data) => {
      setProduct(data);
    });
  }, [id]);

  // The product is not here yet.
  if (product === null) {
    return <p>{t("loading")}</p>;
  }

  return (
    <div>
      <Link to="/products">{t("back")}</Link>

      <div className="box details">
        <img src={product.image} alt={product.name} />

        <div>
          <p className="category">{product.category}</p>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <h2>{product.price} TL</h2>
          <p className="green">
            {t("inStock")}: {product.stock}
          </p>
          <button className="button" onClick={() => addToCart(product)}>
            {t("addToCart")}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
