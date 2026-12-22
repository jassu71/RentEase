import { useEffect, useState, useCallback } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AdminDashboard from "./components/AdminDashboard";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import OrderSuccess from "./components/OrderSuccess";
import MyOrders from "./components/MyOrders";
import Auth from "./components/Auth";
import API from "./services/api";

const getSavedUser = () => {
  try {
    return JSON.parse(localStorage.getItem("rentease_user")) || null;
  } catch {
    return null;
  }
};

// Convert backend cart data into the format expected by your original Cart.jsx.
function normalizeCart(cart) {
  return (cart?.items || [])
    .filter((item) => item.product)
    .map(({ product, quantity, rentalDuration }) => {
      const monthlyRent = Number(product.pricePerMonth || 0);
      const securityDeposit = Number(product.securityDeposit || 0);
      const duration = Number(rentalDuration || 1);
      const totalRent = monthlyRent * duration;

      return {
        ...product,
        id: product._id,
        productId: product._id,
        name: product.name,
        category: product.category,
        image: product.image,
        duration,
        monthlyRent,
        securityDeposit,
        totalRent,
        totalAmount: totalRent + securityDeposit,
        quantity: Number(quantity || 1),
        stock: Number(product.stock || 0),
      };
    });
}

function App() {
  const [currentUser, setCurrentUser] = useState(getSavedUser);

  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState([]);

  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState("");

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const [completedOrder, setCompletedOrder] = useState(null);
  const [currentPage, setCurrentPage] = useState("home");

  const [submittingOrder, setSubmittingOrder] = useState(false);
  const [pendingAddItem, setPendingAddItem] = useState(null);

  // LOGOUT
  const handleLogout = useCallback(() => {
    localStorage.removeItem("rentease_token");
    localStorage.removeItem("rentease_user");

    setCurrentUser(null);
    setCartItems([]);
    setOrders([]);
    setOrdersError("");
    setCompletedOrder(null);

    setCurrentPage("home");
    setIsCartOpen(false);
    setIsCheckoutOpen(false);
    setIsAuthOpen(false);
    setPendingAddItem(null);
  }, []);

  // LOAD CART FROM BACKEND
  const loadCart = useCallback(async () => {
    if (!localStorage.getItem("rentease_token")) {
      setCartItems([]);
      return;
    }

    try {
      const { data } = await API.get("/cart");

      setCartItems(normalizeCart(data.cart));
    } catch (error) {
      console.error(
        "Cart fetch failed:",
        error.response?.data || error.message
      );

      if (error.response?.status === 401) {
        handleLogout();
      }
    }
  }, [handleLogout]);

  // LOAD CUSTOMER ORDERS
  const loadOrders = useCallback(async () => {
    if (!localStorage.getItem("rentease_token")) {
      setOrders([]);
      setOrdersError("Please log in to view your orders.");
      return;
    }

    setOrdersLoading(true);
    setOrdersError("");

    try {
      const { data } = await API.get("/orders/my-orders");

      if (!Array.isArray(data.orders)) {
        throw new Error("Unexpected order response from server.");
      }

      setOrders(data.orders);
    } catch (error) {
      console.error(
        "Order fetch failed:",
        error.response?.status,
        error.response?.data || error.message
      );

      setOrdersError(
        error.response?.data?.message ||
          error.message ||
          "Unable to load orders."
      );

      if (error.response?.status === 401) {
        handleLogout();
      }
    } finally {
      setOrdersLoading(false);
    }
  }, [handleLogout]);

  // LOAD CART WHEN USER LOGS IN
  useEffect(() => {
    if (currentUser) {
      loadCart();
    } else {
      setCartItems([]);
    }
  }, [currentUser, loadCart]);

  // LOAD ORDERS WHEN CUSTOMER OPENS MY ORDERS
  useEffect(() => {
    if (currentPage === "orders" && currentUser) {
      loadOrders();
    }
  }, [currentPage, currentUser, loadOrders]);

  // ADD PRODUCT TO CART
  const handleAddToCart = async (product, selectedDuration) => {
    if (!currentUser) {
      setPendingAddItem({
        ...product,
        selectedDuration:
          selectedDuration || product.duration || 3,
      });

      setIsAuthOpen(true);
      return;
    }

    const productId = product?._id || product?.id;

    const rentalDuration = Number(
      selectedDuration ||
        product?.selectedDuration ||
        product?.duration ||
        3
    );

    if (
      !productId ||
      !/^[a-f\d]{24}$/i.test(String(productId))
    ) {
      window.alert(
        "Invalid product database ID. Please refresh the catalog."
      );
      return;
    }

    if (!Number.isFinite(rentalDuration) || rentalDuration < 1) {
      window.alert("Please select a valid rental duration.");
      return;
    }

    try {
      await API.post("/cart/add", {
        productId,
        quantity: 1,
        rentalDuration,
      });

      await loadCart();

      setIsCartOpen(true);
    } catch (error) {
      console.error(
        "Add to cart error:",
        error.response?.data || error.message
      );

      window.alert(
        error.response?.data?.message ||
          "Unable to add product to cart."
      );
    }
  };

  // UPDATE CART QUANTITY
  // Original Cart.jsx passes: productId, duration, quantity.
  const handleUpdateQuantity = async (
    productId,
    _duration,
    quantity
  ) => {
    if (quantity < 1) return;

    try {
      await API.put("/cart/update", {
        productId,
        quantity,
      });

      await loadCart();
    } catch (error) {
      console.error(
        "Update cart error:",
        error.response?.data || error.message
      );

      window.alert(
        error.response?.data?.message ||
          "Unable to update cart."
      );
    }
  };

  // REMOVE PRODUCT FROM CART
  const handleRemoveItem = async (productId, _duration) => {
    try {
      await API.delete("/cart/remove", {
        data: { productId },
      });

      await loadCart();
    } catch (error) {
      console.error(
        "Remove cart error:",
        error.response?.data || error.message
      );

      window.alert(
        error.response?.data?.message ||
          "Unable to remove item."
      );
    }
  };

  // LOGIN AND HANDLE PENDING CART ITEM
  const handleLogin = async (user) => {
    setCurrentUser(user);
    setIsAuthOpen(false);
    setCurrentPage("home");

    if (pendingAddItem) {
      const product = pendingAddItem;

      setPendingAddItem(null);

      await handleAddToCart(
        product,
        product.selectedDuration
      );
    }

    await loadCart();
  };

  // PLACE RENTAL ORDER
  const handlePlaceOrder = async (checkoutPayload) => {
    if (submittingOrder) return;

    setSubmittingOrder(true);

    try {
      const { data } = await API.post(
        "/orders",
        checkoutPayload
      );

      if (!data.order) {
        throw new Error(
          "The server did not return the created order."
        );
      }

      setCompletedOrder(data.order);

      setIsCheckoutOpen(false);
      setIsCartOpen(false);

      setCartItems([]);

      await loadOrders();
    } catch (error) {
      console.error(
        "Place order error:",
        error.response?.data || error.message
      );

      window.alert(
        error.response?.data?.message ||
          error.message ||
          "Unable to place order."
      );
    } finally {
      setSubmittingOrder(false);
    }
  };

  // CANCEL ORDER
  const handleCancelOrder = async (orderId) => {
    try {
      await API.put(`/orders/${orderId}/cancel`);

      await loadOrders();
      await loadCart();

      window.alert("Order cancelled successfully.");
    } catch (error) {
      console.error(
        "Cancel order error:",
        error.response?.data || error.message
      );

      window.alert(
        error.response?.data?.message ||
          "Unable to cancel this order."
      );

      throw error;
    }
  };

  // OPEN MY ORDERS
  const handleOpenOrders = () => {
    if (!currentUser) {
      setIsAuthOpen(true);
      return;
    }

    setIsCartOpen(false);
    setIsCheckoutOpen(false);
    setCompletedOrder(null);

    setCurrentPage("orders");
  };

  // OPEN ADMIN DASHBOARD
  const handleOpenAdmin = () => {
    if (
      String(currentUser?.role || "").trim().toLowerCase() !==
      "admin"
    ) {
      return;
    }

    setIsCartOpen(false);
    setIsCheckoutOpen(false);
    setCompletedOrder(null);

    setCurrentPage("admin");
  };

  // CART ITEM COUNT
  const cartCount = cartItems.reduce(
    (sum, item) => sum + Number(item.quantity || 0),
    0
  );

  return (
    <>
      <Navbar
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
        onOrdersClick={handleOpenOrders}
        onLoginClick={() => setIsAuthOpen(true)}
        onAdminClick={handleOpenAdmin}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* ORDER SUCCESS */}
      {completedOrder ? (
        <OrderSuccess
          order={completedOrder}
          onContinueShopping={() => {
            setCompletedOrder(null);
            setCurrentPage("home");
          }}
          onViewOrders={() => {
            setCompletedOrder(null);
            setCurrentPage("orders");
          }}
        />
      ) : isCheckoutOpen ? (
        /* CHECKOUT */
        <Checkout
          cartItems={cartItems}
          onBack={() => setIsCheckoutOpen(false)}
          onPlaceOrder={handlePlaceOrder}
          submittingOrder={submittingOrder}
        />
      ) : currentPage === "admin" ? (
        /* ADMIN DASHBOARD */
        <AdminDashboard
          onBack={() => setCurrentPage("home")}
        />
      ) : currentPage === "orders" ? (
        /* MY ORDERS */
        <MyOrders
          orders={orders}
          loading={ordersLoading}
          error={ordersError}
          onRetry={loadOrders}
          onBack={() => setCurrentPage("home")}
          onCancelOrder={handleCancelOrder}
        />
      ) : (
        /* HOME PAGE */
        <Home
          cartCount={cartCount}
          onAddToCart={handleAddToCart}
          onCartClick={() => setIsCartOpen(true)}
        />
      )}

      {/* CART */}
      {isCartOpen &&
        !isCheckoutOpen &&
        !completedOrder && (
          <Cart
            cartItems={cartItems}
            onClose={() => setIsCartOpen(false)}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onCheckout={() => {
              if (!cartItems.length) return;

              if (!currentUser) {
                setIsCartOpen(false);
                setIsAuthOpen(true);
                return;
              }

              setIsCartOpen(false);
              setIsCheckoutOpen(true);
            }}
          />
        )}

      {/* AUTHENTICATION */}
      {isAuthOpen && (
        <Auth
          onClose={() => setIsAuthOpen(false)}
          onLogin={handleLogin}
        />
      )}
    </>
  );
}

export default App;