import { useEffect, useMemo, useState } from "react";

import {
  Search,
  X,
  PackageOpen,
  ArrowRight,
  SlidersHorizontal
} from "lucide-react";

import API from "../services/api";
import ProductCard from "./ProductCard.jsx";

function ProductCatalog({ onViewDetails }) {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const categories = ["All", "Furniture", "Appliances"];

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/products");

      const data = response.data;
      const productList = Array.isArray(data)
        ? data
        : data.products || [];

      setProducts(
        productList.map((product) => ({
          ...product,
          id: product._id,
          price: Number(product.pricePerMonth || 0),
          deposit: Number(product.securityDeposit || 0),
          image:
            product.image?.trim() ||
            "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800",
          duration: [3, 6, 12]
        }))
      );
    } catch (err) {
      console.error("Product loading error:", err);
      setError(
        err.response?.data?.message ||
          "Unable to load products. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        const matchesCategory =
          category === "All" || product.category === category;

        const searchText = search.trim().toLowerCase();

        const matchesSearch =
          product.name?.toLowerCase().includes(searchText) ||
          product.category?.toLowerCase().includes(searchText);

        return (
          matchesCategory &&
          matchesSearch &&
          product.available !== false &&
          Number(product.stock) > 0
        );
      })
      .sort((a, b) => {
        if (sortBy === "low-to-high") return a.price - b.price;
        if (sortBy === "high-to-low") return b.price - a.price;
        return 0;
      });
  }, [products, category, search, sortBy]);

  const clearFilters = () => {
    setCategory("All");
    setSearch("");
    setSortBy("default");
  };

  if (loading) {
    return (
      <section className="products section">
        Loading products...
      </section>
    );
  }

  if (error) {
    return (
      <section className="products section">
        <p>{error}</p>
        <button onClick={fetchProducts}>Try Again</button>
      </section>
    );
  }

  return (
    <section className="products section" id="products">
      <div className="section-heading">
        <div>
          <span className="section-tag">HANDPICKED FOR YOU</span>
          <h2>Explore Our Rentals</h2>
          <p className="catalog-subtitle">
            Discover quality furniture and appliances
            at affordable monthly prices.
          </p>
        </div>

        <span className="product-count">
          {filteredProducts.length} Products Available
        </span>
      </div>

      <div className="catalog-controls">
        <div className="filter-buttons">
          {categories.map((item) => (
            <button
              key={item}
              className={
                category === item
                  ? "filter-btn active"
                  : "filter-btn"
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="catalog-search">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search furniture or appliances..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search && (
            <button
              className="clear-search"
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              <X size={17} />
            </button>
          )}
        </div>
      </div>

      <div className="catalog-toolbar">
        <p className="catalog-result-info">
          Showing <strong>{filteredProducts.length}</strong> of{" "}
          <strong>{products.length}</strong> products
        </p>

        <div className="sort-container">
          <SlidersHorizontal size={17} />
          <label htmlFor="product-sort">Sort by:</label>

          <select
            id="product-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Recommended</option>
            <option value="low-to-high">
              Price: Low to High
            </option>
            <option value="high-to-low">
              Price: High to Low
            </option>
          </select>
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      ) : (
        <div className="empty-products">
          <PackageOpen size={48} />
          <h3>No Products Found</h3>
          <p>
            We couldn't find products matching your search.
            Try another keyword or category.
          </p>

          <button
            className="clear-filters-btn"
            onClick={clearFilters}
          >
            Clear Filters
            <ArrowRight size={17} />
          </button>
        </div>
      )}
    </section>
  );
}

export default ProductCatalog;