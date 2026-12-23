
import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import ProductCard from "./components/ProductCard.jsx";
import Cart from "./components/Cart.jsx";
import { api } from "./services/api";
import "./styles.css";

function App() {
  const [products, setProducts] = useState([]);
  const [items, setItems] = useState([]);
  const [summary, setSummary] = useState({ totalItems: 0, subtotal: 0 });
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadProducts(search = "") {
    try {
      const data = search.trim()
        ? await api.searchProducts(search)
        : await api.getProducts();
      setProducts(data.products);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function loadCart() {
    try {
      const cartData = await api.getCart();
      const summaryData = await api.getSummary();
      setItems(cartData.items);
      setSummary(summaryData);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadProducts();
    loadCart();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadProducts(query);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  async function addProduct(id) {
    try {
      await api.addToCart(id);
      await loadCart();
    } catch (err) {
      setError(err.message);
    }
  }

  async function updateQuantity(id, quantity) {
    if (quantity < 1) return;
    await api.updateQuantity(id, quantity);
    await loadCart();
  }

  async function removeItem(id) {
    await api.removeItem(id);
    await loadCart();
  }

  async function clearCart() {
    await api.clearCart();
    await loadCart();
  }

  return (
    <div className="app">
      <Header
        count={summary.totalItems}
        query={query}
        onQueryChange={setQuery}
      />

      <h2 className="section-title">Our Products</h2>
      {error && <p className="error">{error}</p>}

      {loading ? (
        <p style={{ padding: "20px" }}>Loading products...</p>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={addProduct} />
          ))}
        </div>
      )}

      <Cart
        items={items}
        summary={summary}
        onUpdate={updateQuantity}
        onRemove={removeItem}
        onClear={clearCart}
      />
    </div>
  );
}

export default App;