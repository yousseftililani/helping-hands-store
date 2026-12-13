// All the calls to our backend (json-server) are in this file.
const API_URL = "http://localhost:3001";

// READ - get all products
export async function getProducts() {
  const response = await fetch(API_URL + "/products");
  return response.json();
}

// READ - get one product by its id
export async function getProduct(id) {
  const response = await fetch(API_URL + "/products/" + id);
  return response.json();
}

// CREATE - add a new product
export async function addProduct(product) {
  const response = await fetch(API_URL + "/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });
  return response.json();
}

// UPDATE - change a product
export async function updateProduct(id, product) {
  const response = await fetch(API_URL + "/products/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });
  return response.json();
}

// DELETE - remove a product
export async function deleteProduct(id) {
  await fetch(API_URL + "/products/" + id, { method: "DELETE" });
}

// CREATE - save a message from the contact form
export async function sendMessage(message) {
  const response = await fetch(API_URL + "/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(message),
  });
  return response.json();
}
