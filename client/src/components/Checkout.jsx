import { useState } from "react";
import {
  ArrowLeft,
  MapPin,
  CalendarDays,
  CreditCard,
  ShoppingBag,
  Truck
} from "lucide-react";

function Checkout({
  cartItems,
  onBack,
  onPlaceOrder,
  submittingOrder = false
}) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    deliveryDate: "",
    paymentMethod: "COD"
  });

  const today = new Date();

  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");

  const monthlyTotal = cartItems.reduce(
    (total, item) => total + item.monthlyRent * item.quantity,
    0
  );

  const rentalTotal = cartItems.reduce(
    (total, item) => total + item.totalRent * item.quantity,
    0
  );

  const securityTotal = cartItems.reduce(
    (total, item) => total + item.securityDeposit * item.quantity,
    0
  );

  const payableTotal = rentalTotal + securityTotal;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const orderData = {
      shippingAddress: {
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
        city: formData.city.trim(),
        state: formData.state.trim(),
        pincode: formData.pincode.trim()
      },
      deliveryDate: formData.deliveryDate,
      paymentMethod: formData.paymentMethod
    };

    onPlaceOrder(orderData);
  };

  return (
    <section className="checkout-page">

      <button className="back-button" onClick={onBack}>
        <ArrowLeft size={18} />
        Back to Cart
      </button>

      <div className="checkout-heading">
        <span className="section-tag">ALMOST THERE</span>
        <h1>Complete Your Order</h1>
        <p>Provide your details to schedule your rental delivery.</p>
      </div>

      <form onSubmit={handleSubmit} className="checkout-layout">

        <div className="checkout-form">

          <div className="checkout-card">
            <h2>
              <ShoppingBag size={21} />
              Customer Details
            </h2>

            <div className="form-grid">

              <div className="form-group full-width">
                <label>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  pattern="[6-9][0-9]{9}"
                  maxLength="10"
                  required
                />
              </div>

            </div>
          </div>

          <div className="checkout-card">
            <h2>
              <MapPin size={21} />
              Delivery Address
            </h2>

            <div className="form-grid">

              <div className="form-group full-width">
                <label>House / Street Address</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter your complete delivery address"
                  rows="3"
                  required
                />
              </div>

              <div className="form-group">
                <label>City</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Enter city"
                  required
                />
              </div>

              <div className="form-group">
                <label>State</label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="Enter state"
                  required
                />
              </div>

              <div className="form-group">
                <label>PIN Code</label>
                <input
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  placeholder="6-digit PIN code"
                  pattern="[0-9]{6}"
                  maxLength="6"
                  required
                />
              </div>

            </div>
          </div>

          <div className="checkout-card">
            <h2>
              <Truck size={21} />
              Delivery Schedule
            </h2>

            <div className="form-group">
              <label>Select Delivery Date</label>

              <input
                type="date"
                name="deliveryDate"
                value={formData.deliveryDate}
                onChange={handleChange}
                min={minDate}
                required
              />
            </div>
          </div>

          <div className="checkout-card">
            <h2>
              <CreditCard size={21} />
              Payment Method
            </h2>

            <div className="payment-options">

              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="COD"
                  checked={formData.paymentMethod === "COD"}
                  onChange={handleChange}
                />

                <div>
                  <strong>Cash on Delivery</strong>
                  <p>Pay when your rental products are delivered.</p>
                </div>
              </label>

              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="UPI"
                  checked={formData.paymentMethod === "UPI"}
                  onChange={handleChange}
                />

                <div>
                  <strong>UPI</strong>
                  <p>UPI payment integration will be added later.</p>
                </div>
              </label>

            </div>
          </div>

        </div>

        <aside className="checkout-summary">

          <h2>Order Summary</h2>

          {cartItems.map((item) => (
            <div
              className="checkout-product"
              key={`${item.id}-${item.duration}`}
            >
              <img src={item.image} alt={item.name} />

              <div>
                <h4>{item.name}</h4>
                <p>Quantity: {item.quantity}</p>
                <p>{item.duration} months</p>
                <strong>
                  ₹{item.totalAmount * item.quantity}
                </strong>
              </div>
            </div>
          ))}

          <div className="summary-line">
            <span>Monthly Rental</span>
            <strong>₹{monthlyTotal}</strong>
          </div>

          <div className="summary-line">
            <span>Total Rental Amount</span>
            <strong>₹{rentalTotal}</strong>
          </div>

          <div className="summary-line">
            <span>Security Deposit</span>
            <strong>₹{securityTotal}</strong>
          </div>

          <div className="summary-total">
            <span>Total Payable</span>
            <strong>₹{payableTotal}</strong>
          </div>

          <button
            type="submit"
            className="place-order-btn"
            disabled={cartItems.length === 0 || submittingOrder}
          >
            {submittingOrder ? "Placing Order..." : "Place Order"}
          </button>

          <p className="secure-note">
            <CalendarDays size={15} />
            Your delivery date will be recorded with your order.
          </p>

        </aside>

      </form>
    </section>
  );
}

export default Checkout;