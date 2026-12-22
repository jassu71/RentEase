const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  addToCart,
  getCart,
  updateCartItem,
  removeCartItem,
  clearCart,
} = require("../controllers/cartController");

// GET USER CART
router.get("/", protect, getCart);

// ADD PRODUCT TO CART
router.post("/add", protect, addToCart);

// UPDATE PRODUCT QUANTITY
router.put("/update", protect, updateCartItem);

// REMOVE PRODUCT FROM CART
router.delete("/remove", protect, removeCartItem);

// CLEAR ENTIRE CART
router.delete("/clear", protect, clearCart);

module.exports = router;
