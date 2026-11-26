
const express = require("express");

const app = express();

const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend files
app.use(express.static("public"));

// Product data
let products = [
    {
        id: 1,
        name: "Laptop",
        price: 50000,
        description: "A powerful laptop"
    },
    {
        id: 2,
        name: "Mobile",
        price: 20000,
        description: "A smart mobile phone"
    }
];

// 1. GET - Read all products
app.get("/api/products", (req, res) => {

    res.json(products);

});

// 2. GET - Read single product
app.get("/api/products/:id", (req, res) => {

    const product = products.find(
        p => p.id === Number(req.params.id)
    );

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.json(product);

});

// 3. POST - Create new product
app.post("/api/products", (req, res) => {

    const { name, price, description } = req.body;

    if (!name || price === undefined || !description ||
        Number(price) <= 0 || !Number.isFinite(Number(price))) {
        return res.status(400).json({
            message: "Valid name, positive price and description are required"
        });
    }

    const newProduct = {
        id: products.length
            ? Math.max(...products.map(p => p.id)) + 1
            : 1,
        name,
        price: Number(price),
        description
    };

    products.push(newProduct);

    res.status(201).json({
        message: "Product added successfully",
        product: newProduct
    });

});

// 4. PUT - Update product
app.put("/api/products/:id", (req, res) => {

    const product = products.find(
        p => p.id === Number(req.params.id)
    );

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const { name, price, description } = req.body;

    if (
        typeof name !== "string" || !name.trim() ||
        price === undefined ||
        !Number.isFinite(Number(price)) || Number(price) <= 0 ||
        typeof description !== "string" || !description.trim()
    ) {
        return res.status(400).json({
            message: "Valid name, price and description are required"
        });
    }

    product.name = name.trim();
    product.price = Number(price);
    product.description = description.trim();

    res.json({
        message: "Product updated successfully",
        product
    });

});

// 5. DELETE - Remove product
app.delete("/api/products/:id", (req, res) => {

    const index = products.findIndex(
        p => p.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    products.splice(index, 1);

    res.json({
        message: "Product deleted successfully"
    });

});

// Start server
app.listen(PORT, () => {

    console.log(
        `Server running at http://localhost:${PORT}`
    );

});
