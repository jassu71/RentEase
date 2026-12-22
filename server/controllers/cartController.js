const Cart = require("../models/Cart");
const Product = require("../models/Product");

// ==========================================
// 1. ADD PRODUCT TO CART
// ==========================================
const addToCart = async (req, res) => {
  try {
    const { productId, quantity, rentalDuration } = req.body;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "Product ID is required.",
      });
    }

    const requestedQuantity = Number(quantity ?? 1);
    const requestedDuration = Number(rentalDuration ?? 1);

    if (
      !Number.isInteger(requestedQuantity) ||
      requestedQuantity < 1 ||
      !Number.isInteger(requestedDuration) ||
      requestedDuration < 1
    ) {
      return res.status(400).json({
        success: false,
        message: "Quantity and rental duration must be positive integers.",
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    if (!product.available || product.stock < requestedQuantity) {
      return res.status(400).json({
        success: false,
        message: "Product is unavailable or insufficient stock.",
      });
    }

    let cart = await Cart.findOne({
      user: req.user._id,
    });

    if (!cart) {
      cart = new Cart({
        user: req.user._id,
        items: [],
      });
    }

    const existingItem = cart.items.find(
      (item) => item.product.toString() === productId
    );

    if (existingItem) {
      const updatedQuantity =
        existingItem.quantity + requestedQuantity;

      if (updatedQuantity > product.stock) {
        return res.status(400).json({
          success: false,
          message: "Requested quantity exceeds available stock.",
        });
      }

      existingItem.quantity = updatedQuantity;
      existingItem.rentalDuration = requestedDuration;
    } else {
      cart.items.push({
        product: product._id,
        quantity: requestedQuantity,
        rentalDuration: requestedDuration,
      });
    }

    await cart.save();
    await cart.populate("items.product");

    return res.status(200).json({
      success: true,
      message: "Product added to cart successfully.",
      cart,
    });
  } catch (error) {
    console.error("Add to cart error:", error.message);

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


// ==========================================
// 2. GET USER CART
// ==========================================
const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({
      user: req.user._id,
    }).populate("items.product");

    if (!cart) {
      return res.status(200).json({
        success: true,
        message: "Your cart is empty.",
        cart: {
          items: [],
        },
      });
    }

    return res.status(200).json({
      success: true,
      message: "Cart retrieved successfully.",
      cart,
    });
  } catch (error) {
    console.error("Get cart error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ==========================================
// 3. UPDATE CART ITEM QUANTITY
// ==========================================
const updateCartItem = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const updatedQuantity = Number(quantity);

    if (
      !productId ||
      !Number.isInteger(updatedQuantity) ||
      updatedQuantity < 1
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid product ID and quantity are required.",
      });
    }

    const cart = await Cart.findOne({
      user: req.user._id,
    });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found.",
      });
    }

    const cartItem = cart.items.find(
      (item) => item.product.toString() === productId
    );

    if (!cartItem) {
      return res.status(404).json({
        success: false,
        message: "Product not found in cart.",
      });
    }

    const product = await Product.findById(productId);

    if (
      !product ||
      !product.available ||
      updatedQuantity > product.stock
    ) {
      return res.status(400).json({
        success: false,
        message: "Requested quantity exceeds available stock or product is unavailable.",
      });
    }

    cartItem.quantity = updatedQuantity;

    await cart.save();
    await cart.populate("items.product");

    return res.status(200).json({
      success: true,
      message: "Cart quantity updated successfully.",
      cart,
    });
  } catch (error) {
    console.error("Update cart error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ==========================================
// 4. REMOVE PRODUCT FROM CART
// ==========================================
const removeCartItem = async (req, res) => {
  try {
    const { productId } = req.body;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "Product ID is required.",
      });
    }

    const cart = await Cart.findOne({
      user: req.user._id,
    });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found.",
      });
    }

    const itemExists = cart.items.some(
      (item) => item.product.toString() === productId
    );

    if (!itemExists) {
      return res.status(404).json({
        success: false,
        message: "Product not found in cart.",
      });
    }

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId
    );

    await cart.save();
    await cart.populate("items.product");

    return res.status(200).json({
      success: true,
      message: "Product removed from cart successfully.",
      cart,
    });
  } catch (error) {
    console.error("Remove cart item error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ==========================================
// 5. CLEAR ENTIRE CART
// ==========================================
const clearCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({
      user: req.user._id,
    });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found.",
      });
    }

    cart.items = [];

    await cart.save();

    return res.status(200).json({
      success: true,
      message: "Cart cleared successfully.",
      cart,
    });
  } catch (error) {
    console.error("Clear cart error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ==========================================
// EXPORT ALL CART FUNCTIONS
// ==========================================
module.exports = {
  addToCart,
  getCart,
  updateCartItem,
  removeCartItem,
  clearCart,
};