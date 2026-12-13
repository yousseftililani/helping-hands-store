import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Pencil, Trash2 } from "lucide-react";
import { getProducts, addProduct, updateProduct, deleteProduct } from "../api.js";

function Admin() {
  const { t } = useTranslation();
  const [products, setProducts] = useState([]);

  // One state for each box in the form.
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [image, setImage] = useState("/images/donate.jpg");
  const [description, setDescription] = useState("");

  // null = we are adding a new product. A number = we are editing that product.
  const [editId, setEditId] = useState(null);

  function loadProducts() {
    getProducts().then((data) => {
      setProducts(data);
    });
  }

  useEffect(() => {
    loadProducts();
  }, []);

  function emptyForm() {
    setName("");
    setCategory("");
    setPrice("");
    setStock("");
    setImage("/images/donate.jpg");
    setDescription("");
    setEditId(null);
  }

  function handleSubmit(e) {
    e.preventDefault();

    const product = {
      name: name,
      category: category,
      price: Number(price),
      stock: Number(stock),
      image: image,
      description: description,
    };

    if (editId === null) {
      addProduct(product).then(() => loadProducts());
    } else {
      updateProduct(editId, product).then(() => loadProducts());
    }

    emptyForm();
  }

  // Put the product in the form so we can change it.
  function startEdit(product) {
    setName(product.name);
    setCategory(product.category);
    setPrice(product.price);
    setStock(product.stock);
    setImage(product.image);
    setDescription(product.description);
    setEditId(product.id);
  }

  function handleDelete(id) {
    deleteProduct(id).then(() => loadProducts());
  }

  return (
    <div className="details">
      <form className="box" onSubmit={handleSubmit}>
        <h1>{editId === null ? t("addProduct") : t("editProduct")}</h1>

        <p>{t("name")}</p>
        <input className="field" required value={name} onChange={(e) => setName(e.target.value)} />

        <p>{t("category")}</p>
        <input className="field" required value={category} onChange={(e) => setCategory(e.target.value)} />

        <p>{t("price")}</p>
        <input className="field" type="number" required value={price} onChange={(e) => setPrice(e.target.value)} />

        <p>{t("stock")}</p>
        <input className="field" type="number" required value={stock} onChange={(e) => setStock(e.target.value)} />

        <p>{t("image")}</p>
        <input className="field" value={image} onChange={(e) => setImage(e.target.value)} />

        <p>{t("description")}</p>
        <textarea className="field" rows="3" value={description} onChange={(e) => setDescription(e.target.value)}></textarea>

        <br />
        <button type="submit" className="button">
          {t("save")}
        </button>{" "}
        {editId !== null && (
          <button type="button" className="white-button" onClick={emptyForm}>
            {t("cancel")}
          </button>
        )}
      </form>

      <div className="box">
        <h2>{t("products")}</h2>

        {products.map((product) => (
          <div className="admin-item" key={product.id}>
            <img src={product.image} alt={product.name} />
            <div className="admin-name">
              <b>{product.name}</b>
              <p className="category">
                {product.price} TL - {t("stock")}: {product.stock}
              </p>
            </div>
            <button className="red-button" title={t("edit")} onClick={() => startEdit(product)}>
              <Pencil size={18} color="#1f2a5c" />
            </button>
            <button className="red-button" title={t("delete")} onClick={() => handleDelete(product.id)}>
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;
