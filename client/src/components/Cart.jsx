import {
  X,
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  PackageOpen
} from "lucide-react";

function Cart({
  cartItems,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout
}) {
  const monthlyTotal = cartItems.reduce(
    (total, item) => total + item.monthlyRent * item.quantity,
    0
  );

  const securityTotal = cartItems.reduce(
    (total, item) => total + item.securityDeposit * item.quantity,
    0
  );

  const rentalTotal = cartItems.reduce(
    (total, item) => total + item.totalRent * item.quantity,
    0
  );

  const payableTotal = rentalTotal + securityTotal;

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div
        className="cart-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cart-header">
          <div>
            <h2>
              <ShoppingCart size={22} />
              Your Cart
            </h2>
            <p>
              {cartItems.reduce(
                (total, item) => total + item.quantity,
                0
              )} items selected
            </p>
          </div>

          <button
            className="cart-close"
            onClick={onClose}
            aria-label="Close cart"
          >
            <X size={22} />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <PackageOpen size={55} />
            <h3>Your cart is empty</h3>
            <p>Explore our products and find something you need.</p>

            <button onClick={onClose}>
              Continue Shopping
              <ArrowRight size={17} />
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((item) => (
                <div
                  className="cart-item"
                  key={`${item.id}-${item.duration}`}
                >
                  <img src={item.image} alt={item.name} />

                  <div className="cart-item-info">
                    <h3>{item.name}</h3>

                    <p>₹{item.monthlyRent}/month</p>

                    <span>{item.duration} months rental</span>

                    <div className="quantity-controls">
                      <button
                        onClick={() =>
                          onUpdateQuantity(
                            item.id,
                            item.duration,
                            item.quantity - 1
                          )
                        }
                        disabled={item.quantity <= 1}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={15} />
                      </button>

                      <strong>{item.quantity}</strong>

                      <button
                        onClick={() =>
                          onUpdateQuantity(
                            item.id,
                            item.duration,
                            item.quantity + 1
                          )
                        }
                        aria-label="Increase quantity"
                      >
                        <Plus size={15} />
                      </button>
                    </div>
                  </div>

                  <div className="cart-item-actions">
                    <strong>
                      ₹{item.totalAmount * item.quantity}
                    </strong>

                    <button
                      className="remove-item"
                      onClick={() =>
                        onRemoveItem(item.id, item.duration)
                      }
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h3>Rental Summary</h3>

              <div>
                <span>Monthly Rental</span>
                <strong>₹{monthlyTotal}</strong>
              </div>

              <div>
                <span>Total Rental Amount</span>
                <strong>₹{rentalTotal}</strong>
              </div>

              <div>
                <span>Security Deposit</span>
                <strong>₹{securityTotal}</strong>
              </div>

              <div className="cart-total">
                <span>Total Payable</span>
                <strong>₹{payableTotal}</strong>
              </div>

              <button
                className="checkout-btn"
                onClick={onCheckout}
              >
                Proceed to Checkout
                <ArrowRight size={18} />
              </button>

              <button
                className="continue-shopping"
                onClick={onClose}
              >
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;