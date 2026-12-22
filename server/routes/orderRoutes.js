
const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

const {
  createOrder,
  getMyOrders,
  getOrderById,
  cancelOrder,
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/orderController");

// CUSTOMER ROUTES
router.post("/", protect, createOrder);
router.get("/my-orders", protect, getMyOrders);
router.get("/:id", protect, getOrderById);
router.put("/:id/cancel", protect, cancelOrder);

// ADMIN ROUTES
router.get("/admin/all", protect, admin, getAllOrders);
router.put(
  "/admin/:id/status",
  protect,
  admin,
  updateOrderStatus
);

module.exports = router;
