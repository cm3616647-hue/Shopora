const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");

const {
  addToCart,
  getCart,
  removeFromCart
} = require("../controllers/cart.controller");


// ✅ Add item
router.post("/", authMiddleware, addToCart);

// ✅ Get cart
router.get("/", authMiddleware, getCart);

// ✅ Remove item
router.delete("/:productId", authMiddleware, removeFromCart);

module.exports = router;