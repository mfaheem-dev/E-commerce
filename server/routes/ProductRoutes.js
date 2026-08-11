const express = require("express");
const multer = require("multer");
const Product = require("../models/Product");

const {
  addProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/ProductController");

const router = express.Router();

// =========================
// GET All Products
// =========================
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// =========================
// Multer Storage
// =========================
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },

  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// =========================
// Add Product
// =========================
router.post("/add", upload.single("image"), addProduct);

// =========================
// Update Product
// =========================
router.put("/:id", updateProduct);

// =========================
// Delete Product
// =========================
router.delete("/:id", deleteProduct);

module.exports = router;