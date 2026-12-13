// All the calls to our backend (json-server) are in this file.
const API_URL = "http://localhost:3001";

// READ - get all products
export function getProducts() {
  return fetch(API_URL + "/products").then((response) => response.json());
}

// READ - get one product
export function getProduct(id) {
  return fetch(API_URL + "/products/" + id).then((response) => response.json());
}

// CREATE - add a new product
export function addProduct(product) {
  return fetch(API_URL + "/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });
}

// UPDATE - change a product
export function updateProduct(id, product) {
  return fetch(API_URL + "/products/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });
}

// DELETE - remove a product
export function deleteProduct(id) {
  return fetch(API_URL + "/products/" + id, {
    method: "DELETE",
  });
}

// CREATE - save a message from the contact form
export function sendMessage(message) {
  return fetch(API_URL + "/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(message),
  });
}
