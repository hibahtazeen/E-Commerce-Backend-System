const express = require("express");
const Order = require("../models/Order");
const Product = require("../models/Product");
const auth = require("../middleware/auth");

const router = express.Router();


// CREATE ORDER
router.post("/", auth, async (req, res) => {
    try {
        const { productId, quantity } = req.body;

        const product = await Product.findByPk(productId);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        const totalPrice = product.price * quantity;

        const order = await Order.create({
            ProductId: productId,
            UserId: req.user.id,
            quantity,
            totalPrice
        });

        res.json(order);

    } catch (err) {
        res.status(500).json(err);
    }
});


// GET USER ORDERS
router.get("/", auth, async (req, res) => {
    const orders = await Order.findAll({
        where: { UserId: req.user.id }
    });

    res.json(orders);
});

module.exports = router;