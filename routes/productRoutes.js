const express = require("express");
const Product = require("../models/Product");
const auth = require("../middleware/auth");

const router = express.Router();


// CREATE PRODUCT (protected)
router.post("/", auth, async (req, res) => {
    try {
        const { name, price, description, stock } = req.body;

        const product = await Product.create({
            name,
            price,
            description,
            stock
        });

        res.json(product);
    } catch (err) {
        res.status(500).json(err);
    }
});


// GET ALL PRODUCTS
router.get("/", async (req, res) => {
    const products = await Product.findAll();
    res.json(products);
});


// GET SINGLE PRODUCT
router.get("/:id", async (req, res) => {
    const product = await Product.findByPk(req.params.id);
    res.json(product);
});


// UPDATE PRODUCT (optional but good for marks)
router.put("/:id", auth, async (req, res) => {
    await Product.update(req.body, {
        where: { id: req.params.id }
    });

    res.json({ message: "Product updated" });
});


// DELETE PRODUCT
router.delete("/:id", auth, async (req, res) => {
    await Product.destroy({
        where: { id: req.params.id }
    });

    res.json({ message: "Product deleted" });
});

module.exports = router;