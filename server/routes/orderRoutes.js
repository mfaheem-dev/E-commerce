const express = require("express");
const router = express.Router();

const Order = require("../models/Order");
const { createOrder } = require("../controllers/orderController");

// Add Order
router.post("/add", createOrder);

// Get All Orders
router.get("/all", async (req, res) => {
  try {
    const orders = await Order.find()
      .populate({
        path: "productId",
        select: "name image category",
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    console.error("Fetch Orders Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;