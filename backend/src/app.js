const express = require("express");
const cors = require("cors");
const path = require("path"); 
require("dotenv").config();

const productRoutes = require("./routes/productRoutes");
const authRoutes = require("./routes/authRoutes");
const categoryRoutes = require("./routes/categoryRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname,"../uploads")));
app.use("/api/categories", categoryRoutes);

app.get("/", (req, res) => {
  res.send("Ngan Hanh API running...");
});

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);

module.exports = app;