require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const ProductRoutes = require("./routes/ProductRoutes");
const orderRoutes = require("./routes/orderRoutes");
console.log("orderRoutes =", orderRoutes);
const path = require("path");
const app = express();

connectDB();

app.use(cors());
app.use(express.json());


app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/uploads", express.static("uploads"));
app.use("/api/products", ProductRoutes);
app.use("/api/orders", orderRoutes);

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server Running On ${PORT}`);
});