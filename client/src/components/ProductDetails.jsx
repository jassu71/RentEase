import { useState } from "react";
import {
  X,
  ShieldCheck,
  Truck,
  ShoppingCart,
  CalendarDays
} from "lucide-react";

function ProductDetails({ product, onClose, onAddToCart }) {
  const [duration, setDuration] = useState(3);

  if (!product) return null;

  const monthlyRent = product.price;
  const securityDeposit = product.deposit;
  const totalRent = monthlyRent * duration;
  const totalAmount = totalRent + securityDeposit;

  const handleAddToCart = () => {
    const cartItem = {
      ...product,
      duration,
      monthlyRent,
      securityDeposit,
      totalRent,
      totalAmount,
      quantity: 1
    };

    onAddToCart(cartItem);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="product-details-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close product details"
        >
          <X size={22} />
        </button>

        <div className="details-grid">
          <div className="details-image">
            <img src={product.image} alt={product.name} />
          </div>

          <div className="details-content">
            <span className="product-category">
              {product.category}
            </span>

            <h2>{product.name}</h2>

            <div className="details-price">
              <strong>₹{monthlyRent}</strong>
              <span>/ month</span>
            </div>

            <p className="deposit-info">
              Security Deposit: ₹{securityDeposit}
            </p>

            <div className="duration-section">
              <h3>
                <CalendarDays size={18} />
                Select Rental Duration
              </h3>

              <div className="duration-options">
                {product.duration.map((months) => (
                  <button
                    key={months}
                    className={
                      duration === months
                        ? "duration-btn active"
                        : "duration-btn"
                    }
                    onClick={() => setDuration(months)}
                  >
                    {months} Months
                  </button>
                ))}
              </div>
            </div>

            <div className="price-breakdown">
              <h3>Price Breakdown</h3>

              <div>
                <span>Monthly Rent</span>
                <span>₹{monthlyRent}</span>
              </div>

              <div>
                <span>Duration</span>
                <span>{duration} Months</span>
              </div>

              <div>
                <span>Total Rental Amount</span>
                <span>₹{totalRent}</span>
              </div>

              <div>
                <span>Security Deposit</span>
                <span>₹{securityDeposit}</span>
              </div>

              <div className="total-row">
                <strong>Total Payable</strong>
                <strong>₹{totalAmount}</strong>
              </div>
            </div>

            <div className="details-features">
              <div>
                <Truck size={18} />
                <span>Doorstep Delivery</span>
              </div>

              <div>
                <ShieldCheck size={18} />
                <span>Quality Checked Product</span>
              </div>
            </div>

            <button
              className="add-cart-btn"
              onClick={handleAddToCart}
            >
              <ShoppingCart size={19} />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;