import { useState } from "react";

import ProductDetails from "../components/ProductDetails";
import ProductCatalog from "../components/ProductCatalog";

import {
  Search,
  Truck,
  ShieldCheck,
  Wallet,
  MapPin,
  ArrowRight,
  ShoppingCart
} from "lucide-react";

function Home({ cartCount, onAddToCart, onCartClick }) {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <>
      {/* FLOATING CART BUTTON */}

      <button
        className="floating-cart-button"
        onClick={onCartClick}
        aria-label="Open shopping cart"
      >
        <ShoppingCart size={21} />
        <span>Cart</span>

        {cartCount > 0 && (
          <span className="cart-badge">
            {cartCount}
          </span>
        )}
      </button>

      {/* HERO SECTION */}

      <section className="hero">

        <div className="hero-content">

          <span className="hero-tag">
            SMART LIVING, SMART RENTING
          </span>

          <h1>
            Make Your Space
            <br />
            Feel Like <span>Home.</span>
          </h1>

          <p>
            Furniture and appliances delivered to your doorstep.
            Enjoy affordable monthly rentals, flexible plans,
            and hassle-free relocation.
          </p>

          <div className="search-box">
            <Search size={21} />

            <input
              type="text"
              placeholder="Search sofas, beds, refrigerators..."
            />

            <button>Search</button>
          </div>

          <div className="hero-location">
            <MapPin size={17} />
            <span>
              Rental services available in selected cities
            </span>
          </div>

          <div className="hero-info">
            <span>✓ Flexible rental plans</span>
            <span>✓ Hassle-free delivery</span>
            <span>✓ Reliable support</span>
          </div>

          <a href="#products" className="hero-explore">
            Explore Rentals
            <ArrowRight size={18} />
          </a>

        </div>

        <div className="hero-image">

          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000"
            alt="Modern furnished living room"
          />

          <div className="hero-image-label">
            <Truck size={20} />

            <div>
              <strong>Delivered to your doorstep</strong>
              <p>Convenient rental experience</p>
            </div>
          </div>

        </div>

      </section>

      {/* PRODUCT CATALOG */}

      <ProductCatalog
        onViewDetails={setSelectedProduct}
      />

      {/* PRODUCT DETAILS */}

      {selectedProduct && (
        <ProductDetails
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={onAddToCart}
        />
      )}

      {/* HOW IT WORKS */}

      <section
        className="how-it-works section"
        id="how-it-works"
      >

        <div className="section-heading center-heading">
          <div>
            <span className="section-tag">
              SIMPLE & CONVENIENT
            </span>

            <h2>How RentEase Works</h2>

            <p>
              Get everything you need in three simple steps.
            </p>
          </div>
        </div>

        <div className="steps-grid">

          <div className="step-card">
            <div className="step-icon">
              <Search size={30} />
            </div>

            <h3>1. Choose Products</h3>

            <p>
              Explore our collection and select products
              that match your requirements.
            </p>
          </div>

          <div className="step-card">
            <div className="step-icon">
              <Wallet size={30} />
            </div>

            <h3>2. Select Rental Plan</h3>

            <p>
              Choose a rental duration that suits
              your budget and lifestyle.
            </p>
          </div>

          <div className="step-card">
            <div className="step-icon">
              <Truck size={30} />
            </div>

            <h3>3. Get Delivery</h3>

            <p>
              Schedule doorstep delivery and enjoy
              your rented products.
            </p>
          </div>

        </div>

      </section>

      {/* BENEFITS */}

      <section className="benefits section">

        <div className="benefit-item">
          <Truck size={30} />

          <div>
            <h3>Easy Delivery</h3>
            <p>Convenient doorstep delivery.</p>
          </div>
        </div>

        <div className="benefit-item">
          <ShieldCheck size={30} />

          <div>
            <h3>Reliable Support</h3>
            <p>Assistance whenever you need it.</p>
          </div>
        </div>

        <div className="benefit-item">
          <Wallet size={30} />

          <div>
            <h3>Affordable Rentals</h3>
            <p>Flexible monthly rental options.</p>
          </div>
        </div>

      </section>

      {/* FOOTER */}

      <footer className="footer">

        <div>
          <h2>RentEase</h2>

          <p>
            Making modern living affordable and convenient.
          </p>
        </div>

        <p>
          © 2026 RentEase. All rights reserved.
        </p>

      </footer>

    </>
  );
}

export default Home;