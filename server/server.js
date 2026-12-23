
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;
const API_URL = "https://dummyjson.com/products";

let products = [];
let cart = [];

// Load products from DummyJSON
async function loadProducts() {
    const response = await fetch(API_URL + "?limit=0");
    const data = await response.json();
    products = data.products;
}

// 1. Get all products
app.get("/products", (req, res) => {
    res.json({ products });
});

// 2. Search products
// Keep this route BEFORE /products/:id
app.get("/products/search", (req, res) => {
    const q = (req.query.q || "").toLowerCase();

    const result = products.filter(product =>
        product.title.toLowerCase().includes(q)
    );

    res.json({ products: result });
});

// 3. Get product by ID
app.get("/products/:id", (req, res) => {
    const product = products.find(
        p => p.id === Number(req.params.id)
    );

    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
});

// 4. Add product to cart
app.post("/cart", (req, res) => {
    const { productId, quantity = 1 } = req.body;

    const product = products.find(
        p => p.id === Number(productId)
    );

    if (!product || !Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({ message: "Invalid product or quantity" });
    }

    const existing = cart.find(
        item => item.product.id === product.id
    );

    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({ product, quantity });
    }

    res.status(201).json({ message: "Product added", cart });
});

// 5. Get cart
app.get("/cart", (req, res) => {
    res.json({ items: cart });
});

// 6. Update cart quantity
app.put("/cart/:id", (req, res) => {
    const item = cart.find(
        item => item.product.id === Number(req.params.id)
    );

    const quantity = Number(req.body.quantity);

    if (!item || !Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({ message: "Invalid item or quantity" });
    }

    item.quantity = quantity;

    res.json({ message: "Quantity updated", cart });
});

// 7. Remove one item
app.delete("/cart/:id", (req, res) => {
    cart = cart.filter(
        item => item.product.id !== Number(req.params.id)
    );

    res.json({ message: "Item removed", cart });
});

// 8. Clear entire cart
app.delete("/cart", (req, res) => {
    cart = [];
    res.json({ message: "Cart cleared" });
});

// 9. Cart summary
app.get("/cart/summary", (req, res) => {
    const totalItems = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    const subtotal = cart.reduce(
        (sum, item) => sum + item.product.price * item.quantity, 0
    );

    res.json({ totalItems, subtotal });
});

// Start server after loading products
async function startServer() {
    try {
        await loadProducts();
        console.log("Products loaded:", products.length);

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Unable to load products:", error.message);
    }
}

startServer();
