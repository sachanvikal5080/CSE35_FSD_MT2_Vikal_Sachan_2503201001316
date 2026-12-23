const BASE_URL = "http://localhost:5000";

async function request(url, options = {}) {
  const response = await fetch(BASE_URL + url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "API request failed");
  }
  return data;
}

export const api = {
  getProducts: () => request("/products"),
  searchProducts: (q) => request(`/products/search?q=${encodeURIComponent(q)}`),
  getCart: () => request("/cart"),
  getSummary: () => request("/cart/summary"),
  addToCart: (productId) =>
    request("/cart", {
      method: "POST",
      body: JSON.stringify({ productId, quantity: 1 }),
    }),
  updateQuantity: (id, quantity) =>
    request(`/cart/${id}`, {
      method: "PUT",
      body: JSON.stringify({ quantity }),
    }),
  removeItem: (id) => request(`/cart/${id}`, { method: "DELETE" }),
  clearCart: () => request("/cart", { method: "DELETE" }),
};