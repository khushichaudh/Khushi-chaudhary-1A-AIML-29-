
// Import packages
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

// Middleware
app.use(express.json());

// Product Schema
const productSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    description: {
        type: String,
        required: true
    }

});

// Product Model
const Product = mongoose.model("Product", productSchema);


// 1. CREATE - Add Product
app.post("/api/products", async (req, res) => {

    try {

        const product = new Product(req.body);

        const savedProduct = await product.save();

        res.status(201).json({
            message: "Product added successfully",
            product: savedProduct
        });

    } catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

});


// 2. READ - Get All Products
app.get("/api/products", async (req, res) => {

    try {

        const products = await Product.find();

        res.json(products);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// 3. READ - Get Single Product
app.get("/api/products/:id", async (req, res) => {

    try {

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json(product);

    } catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

});


// 4. UPDATE - Update Product
app.put("/api/products/:id", async (req, res) => {

    try {

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json({
            message: "Product updated successfully",
            product: product
        });

    } catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

});


// 5. DELETE - Delete Product
app.delete("/api/products/:id", async (req, res) => {

    try {

        const product = await Product.findByIdAndDelete(
            req.params.id
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json({
            message: "Product deleted successfully"
        });

    } catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

});


// Connect MongoDB and start server
async function startServer() {

    try {

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully!");

        app.listen(process.env.PORT || 3000, () => {
            console.log("Server running on port 3000");
        });

    } catch (error) {

        console.log("Database Connection Error:", error.message);

    }

}

startServer();
