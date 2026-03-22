const express = require('express');
const cors = require('cors');

const products = require('./data/products');

const app = express();

app.use(cors());

app.use(express.json());

app.use('/images', express.static('public/images'));

app.get('/api/products', (req, res) => {
    res.json(products);
});

app.get('/api/categories', (req, res) => {
    try {
        if (!Array.isArray(products)) {
            return res.json(["All", "Clothing", "Accessories", "Electronics"]);
        }
        const categories = ["All", ...new Set(products.map(p => p.category))];
        res.json(categories);
    } catch (error) {
        console.error("Category Route Error:", error);
        res.status(500).json({ error: "Failed to fetch categories" });
    }
});

app.get("/", (req, res) => {
    res.send("E-Commerce Product API is running...");
});

app.listen(5001, () => {
    console.log("Backend server is running at http://localhost:5001");
});