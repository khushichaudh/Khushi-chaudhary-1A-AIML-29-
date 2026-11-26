
const express = require("express");
const router = express.Router();

const Order = require("../models/order");
const Product = require("../models/Product");

// GET - Display all successful orders
router.get("/", async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST - Checkout and demo payment
router.post("/checkout", async (req, res) => {
    try {
        const { items } = req.body;

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                message: "Your cart is empty"
            });
        }

        let totalAmount = 0;
        const orderItems = [];

        // Verify products and calculate total
        for (const item of items) {
            const product = await Product.findById(item.productId);

            if (!product) {
                return res.status(404).json({
                    message: "Product not found"
                });
            }

            const quantity = Number(item.quantity);

            if (!Number.isInteger(quantity) || quantity < 1) {
                return res.status(400).json({
                    message: "Invalid product quantity"
                });
            }

            if (product.stock < quantity) {
                return res.status(400).json({
                    message: `Insufficient stock for ${product.name}`
                });
            }

            totalAmount += product.price * quantity;

            orderItems.push({
                productId: product._id,
                name: product.name,
                price: product.price,
                quantity: quantity
            });
        }

        // Demo payment simulation
        const paymentStatus = "Successful";

        // Reduce product stock
        for (const item of items) {
            await Product.findByIdAndUpdate(
                item.productId,
                { $inc: { stock: -Number(item.quantity) } }
            );
        }

        // Create order
        const order = new Order({
            items: orderItems,
            totalAmount,
            paymentStatus,
            orderStatus: "Placed"
        });

        const savedOrder = await order.save();

        res.status(201).json({
            message: "Demo payment successful!",
            order: savedOrder
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
