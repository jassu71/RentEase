import { useCallback, useEffect, useState } from "react";
import {
  Package,
  CalendarDays,
  CreditCard,
  MapPin,
  ShoppingBag,
  XCircle
} from "lucide-react";
import API from "../services/api";
import "./MyOrders.css";

function MyOrders({ onBack, onCancelOrder }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/orders/my-orders");
      const data = response.data.orders || response.data;

      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("My Orders Error:", err);
      setError(
        err.response?.data?.message || "Unable to load your orders."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  const formatPrice = (amount) =>
    Number(amount || 0).toLocaleString("en-IN");

  const getItemTotal = (item) => {
    const rent =
      Number(item.pricePerMonth || 0) *
      Number(item.rentalDuration || 1) *
      Number(item.quantity || 1);

    const deposit =
      Number(item.securityDeposit || 0) *
      Number(item.quantity || 1);

    return rent + deposit;
  };

  const handleCancel = async (orderId) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) {
      return;
    }

    try {
      await onCancelOrder?.(orderId);
      await fetchOrders();
    } catch (err) {
      console.error("Cancel order error:", err);
    }
  };

  if (loading) {
    return (
      <section className="my-orders-page">
        <h1>My Orders</h1>
        <p>Loading your orders...</p>
      </section>
    );
  }

  return (
    <section className="my-orders-page">
      <div className="orders-header">
        <div>
          <span className="section-tag">YOUR RENTALS</span>
          <h1>My Orders</h1>
          <p>View and track your rental orders.</p>
        </div>

        <button className="orders-back-btn" onClick={onBack}>
          Continue Shopping
        </button>
      </div>

      {error && (
        <div className="orders-error">
          <p>{error}</p>
          <button onClick={fetchOrders}>Try Again</button>
        </div>
      )}

      {!error && orders.length === 0 && (
        <div className="empty-orders">
          <ShoppingBag size={45} />
          <h2>No Orders Yet</h2>
          <p>Your rental orders will appear here after checkout.</p>
          <button onClick={onBack}>Explore Products</button>
        </div>
      )}

      <div className="orders-list">
        {orders.map((order) => (
          <article className="order-card" key={order._id}>
            <div className="order-card-header">
              <div>
                <span className="order-label">Order Number</span>
                <h3>{order.orderNumber || order._id}</h3>
              </div>

              <span
                className={`order-status ${String(
                  order.orderStatus || "Pending"
                ).toLowerCase().replaceAll(" ", "-")}`}
              >
                {order.orderStatus || "Pending"}
              </span>
            </div>

            <div className="order-details-grid">
              <div>
                <CalendarDays size={18} />
                <span>Order Date</span>
                <strong>{formatDate(order.createdAt)}</strong>
              </div>

              <div>
                <CalendarDays size={18} />
                <span>Delivery Date</span>
                <strong>{formatDate(order.deliveryDate)}</strong>
              </div>

              <div>
                <CreditCard size={18} />
                <span>Payment Method</span>
                <strong>{order.paymentMethod || "Not available"}</strong>
              </div>

              <div>
                <Package size={18} />
                <span>Total Amount</span>
                <strong>₹{formatPrice(order.totalAmount)}</strong>
              </div>
            </div>

            <div className="order-items">
              <h4>Ordered Products</h4>

              {(order.items || []).map((item, index) => (
                <div className="order-item" key={index}>
                  <div className="order-item-info">
                    {item.image && (
                      <img src={item.image} alt={item.name} />
                    )}

                    <div>
                      <strong>{item.name || "Rental Product"}</strong>
                      <p>
                        Quantity: {item.quantity} ·{" "}
                        {item.rentalDuration} months
                      </p>
                    </div>
                  </div>

                  <strong>₹{formatPrice(getItemTotal(item))}</strong>
                </div>
              ))}
            </div>

            {order.shippingAddress && (
              <div className="order-delivery-address">
                <h4>
                  <MapPin size={18} /> Delivery Address
                </h4>

                <p>
                  {order.shippingAddress.fullName},{" "}
                  {order.shippingAddress.address},{" "}
                  {order.shippingAddress.city},{" "}
                  {order.shippingAddress.state} -{" "}
                  {order.shippingAddress.pincode}
                </p>
              </div>
            )}

            {["Pending", "Confirmed"].includes(order.orderStatus) && (
              <button
                className="cancel-order-button"
                onClick={() => handleCancel(order._id)}
              >
                <XCircle size={17} />
                Cancel Order
              </button>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export default MyOrders;