import {
  CheckCircle,
  Package,
  Truck,
  CalendarDays,
  ArrowRight
} from "lucide-react";

function OrderSuccess({
  order,
  onContinueShopping,
  onViewOrders
}) {
  if (!order) return null;

  const deliveryAddress = order.shippingAddress || {};

  const deliveryDate = order.deliveryDate
    ? new Date(order.deliveryDate).toLocaleDateString("en-IN")
    : "Not specified";

  const orderId = order.orderNumber || order._id || order.id;

  return (
    <section className="order-success-page">
      <div className="success-card">

        <div className="success-icon">
          <CheckCircle size={65} />
        </div>

        <h1>Order Placed Successfully!</h1>

        <p>
          Thank you for choosing RentEase.
          Your rental order has been recorded.
        </p>

        <div className="order-id">
          Order ID: <strong>{orderId}</strong>
        </div>

        <div className="success-details">

          <div>
            <Package size={21} />
            <span>
              Products: {order.items?.length || 0}
            </span>
          </div>

          <div>
            <CalendarDays size={21} />
            <span>
              Delivery Date: {deliveryDate}
            </span>
          </div>

          <div>
            <Truck size={21} />
            <span>
              Delivery Address:{" "}
              {deliveryAddress.city || ""},{" "}
              {deliveryAddress.state || ""}
            </span>
          </div>

        </div>

        <div className="success-total">
          <span>Total Payable</span>
          <strong>₹{order.totalAmount}</strong>
        </div>

        {onViewOrders && (
          <button
            className="continue-btn"
            onClick={onViewOrders}
          >
            View My Orders
            <ArrowRight size={18} />
          </button>
        )}

        <button
          className="continue-btn"
          onClick={onContinueShopping}
        >
          Continue Shopping
          <ArrowRight size={18} />
        </button>

      </div>
    </section>
  );
}

export default OrderSuccess;