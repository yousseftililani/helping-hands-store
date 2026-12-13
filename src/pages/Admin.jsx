import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Pencil, Trash2 } from "lucide-react";
import { getProducts, addProduct, updateProduct, deleteProduct } from "../api.js";

// An empty form, used when adding a new product.
const emptyForm = {
  name: "",
  category: "",
  price: "",
  stock: "",
  image: "/images/donate.jpg",
  description: "",
};

function Admin() {
  const { t } = useTranslation();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null); // null means "adding", not "editing"

  function loadProducts() {
    getProducts().then((data) => setProducts(data));
  }

  useEffect(() => {
    loadProducts();
  }, []);

  // One function for every input: it uses the input's name to know what to change.
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const product = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    };

    if (editId === null) {
      addProduct(product).then(() => loadProducts());
    } else {
      updateProduct(editId, product).then(() => loadProducts());
    }

    setForm(emptyForm);
    setEditId(null);
  }

  function startEdit(product) {
    setEditId(product.id);
    setForm(product);
  }

  function cancelEdit() {
    setEditId(null);
    setForm(emptyForm);
  }

  function handleDelete(id) {
    deleteProduct(id).then(() => loadProducts());
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <form onSubmit={handleSubmit} className="bg-white rounded shadow p-6 flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-[#1f2a5c] mb-2">
          {editId === null ? t("addProduct") : t("editProduct")}
        </h1>

        <label>{t("name")}</label>
        <input name="name" required value={form.name} onChange={handleChange} className="border p-2 rounded" />

        <label>{t("category")}</label>
        <input name="category" required value={form.category} onChange={handleChange} className="border p-2 rounded" />

        <label>{t("price")}</label>
        <input name="price" type="number" min="0" required value={form.price} onChange={handleChange} className="border p-2 rounded" />

        <label>{t("stock")}</label>
        <input name="stock" type="number" min="0" required value={form.stock} onChange={handleChange} className="border p-2 rounded" />

        <label>{t("image")}</label>
        <input name="image" value={form.image} onChange={handleChange} className="border p-2 rounded" />

        <label>{t("description")}</label>
        <textarea name="description" rows="3" value={form.description} onChange={handleChange} className="border p-2 rounded"></textarea>

        <div className="flex gap-2 mt-2">
          <button type="submit" className="flex-1 bg-[#1f2a5c] text-white py-2 rounded">
            {t("save")}
          </button>
          {editId !== null && (
            <button type="button" onClick={cancelEdit} className="flex-1 border py-2 rounded">
              {t("cancel")}
            </button>
          )}
        </div>
      </form>

      <div className="bg-white rounded shadow p-6">
        <h2 className="text-2xl font-bold text-[#1f2a5c] mb-4">{t("products")}</h2>

        {products.map((product) => (
          <div key={product.id} className="flex items-center gap-3 border-b py-2">
            <img src={product.image} alt="" className="w-12 h-12 object-cover rounded" />
            <div className="flex-1">
              <p className="font-bold">{product.name}</p>
              <p className="text-sm text-gray-500">
                {product.price} TL - {t("stock")}: {product.stock}
              </p>
            </div>
            <button onClick={() => startEdit(product)} aria-label={t("edit")} className="text-[#1f2a5c]">
              <Pencil size={18} />
            </button>
            <button onClick={() => handleDelete(product.id)} aria-label={t("delete")} className="text-red-600">
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;
