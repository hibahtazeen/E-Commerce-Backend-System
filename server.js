const express = require("express");
const sequelize = require("./config/db");


const User = require("./models/User");
const Product = require("./models/Product");
const Order = require("./models/Order");

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");

require("dotenv").config();

const app = express();

app.use(express.json());
app.use("/auth", authRoutes);
app.use("/products", productRoutes);
app.use("/orders", orderRoutes);

app.get("/", (req, res) => {
    res.send("E-commerce Backend Running");
});

sequelize.authenticate()
    .then(() => {
        console.log("Database connected");

        sequelize.sync()
            .then(() => {
                console.log("Tables synced");

                app.listen(5002, () => {
                    console.log("Server running on port 5002");
                });
            });
    })
    .catch((err) => {
        console.log(err);
    });