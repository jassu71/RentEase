import { ArrowRight } from "lucide-react";

function ProductCard({ product, onViewDetails }) {

  return (

    <div className="product-card">

      <div className="product-image">

        <img
          src={product.image}
          alt={product.name}
        />

        <span className="product-badge">
          Popular
        </span>

      </div>

      <div className="product-details">

        <span className="product-category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <div className="product-price">

          <div>
            <strong>₹{product.price}</strong>
            <span>/ month</span>
          </div>

          <button onClick={() => onViewDetails(product)}>
            <ArrowRight size={19} />
          </button>

        </div>

        <p className="deposit-text">
          Security Deposit: ₹{product.deposit}
        </p>

      </div>

    </div>

  );

}

export default ProductCard;