const Product = require("../models/Product");

// =====================
// Get All Products
// =====================

const getProducts = async (req, res) => {
  try {
    const products = await Product.find();

    res.json(products);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// =====================
// Add Product
// =====================

const addProduct = async (req, res) => {
  try {
   const product = new Product({
  name: req.body.name,
  brand: req.body.brand,
  category: req.body.category,
  price: req.body.price,
  discountPrice: req.body.discountPrice,
  stock: req.body.stock,
  description: req.body.description,
  image: req.file ? req.file.filename : "",
  hostId: req.body.hostId,
});

    await product.save();

    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// =====================
// Update Product
// =====================

const updateProduct = async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        brand: req.body.brand,
        category: req.body.category,
        price: req.body.price,
        discountPrice: req.body.discountPrice,
        description: req.body.description,
      },
      {
        new: true,
      }
    );

    res.json(updatedProduct);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// =====================
// Delete Product
// =====================

const deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);

    res.json({
      message: "Product Deleted Successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

module.exports = {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
};