require("dotenv").config();

const mongoose = require("mongoose");
const Order = require("./models/Order");
const User = require("./models/User");

async function checkOrders() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const orders = await Order.find()
      .populate("user", "name email role")
      .sort({ createdAt: -1 });

    console.log("\n========== RENT EASE ORDER DIAGNOSTICS ==========");
    console.log("Total orders:", orders.length);

    for (const order of orders) {
      console.log("\n--------------------------------");
      console.log("Order Number:", order.orderNumber);
      console.log("Order ID:", order._id);
      console.log("Customer:", order.user?.name || "Missing user");
      console.log("Email:", order.user?.email || "Missing user");
      console.log("User ID:", order.user?._id || "Missing user");
      console.log("Status:", order.orderStatus);
      console.log("Amount:", order.totalAmount);
      console.log("Created:", order.createdAt);
    }

    console.log("\n========== END OF REPORT ==========");
  } catch (error) {
    console.error("Diagnostic error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

checkOrders();