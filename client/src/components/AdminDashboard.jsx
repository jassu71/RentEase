import { useEffect, useState } from "react";
import API from "../services/api";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Plus,
  Pencil,
  Trash2,
  RefreshCw,
  X,
} from "lucide-react";
import "./AdminDashboard.css";

const emptyProduct = {
  name: "",
  description: "",
  category: "Furniture",
  pricePerMonth: "",
  securityDeposit: "",
  image: "",
  stock: "",
  available: true,
};

const statuses = [
  "Pending",
  "Confirmed",
  "Processing",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];

function AdminDashboard({ onBack }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);
  const [productForm, setProductForm] = useState(emptyProduct);
  const [saving, setSaving] = useState(false);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const [productResponse, orderResponse] = await Promise.all([
        API.get("/products"),
        API.get("/orders/admin/all"),
      ]);

      const productData = productResponse.data;
      const orderData = orderResponse.data;

      setProducts(
        Array.isArray(productData)
          ? productData
          : productData.products || []
      );

      setOrders(orderData.orders || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load dashboard data. Please check your admin login."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const openAddForm = () => {
    setEditingProductId(null);
    setProductForm(emptyProduct);
    setShowProductForm(true);
    setError("");
    setSuccess("");
  };

  const openEditForm = (product) => {
    setEditingProductId(product._id);
    setProductForm({
      name: product.name || "",
      description: product.description || "",
      category: product.category || "Furniture",
      pricePerMonth: product.pricePerMonth ?? "",
      securityDeposit: product.securityDeposit ?? "",
      image: product.image || "",
      stock: product.stock ?? "",
      available: product.available ?? true,
    });
    setShowProductForm(true);
    setError("");
    setSuccess("");
  };

  const handleProductChange = (event) => {
    const { name, value, type, checked } = event.target;

    setProductForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleProductSubmit = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const payload = {
        ...productForm,
        pricePerMonth: Number(productForm.pricePerMonth),
        securityDeposit: Number(productForm.securityDeposit),
        stock: Number(productForm.stock),
      };

      if (editingProductId) {
        await API.put(`/products/${editingProductId}`, payload);
        setSuccess("Product updated successfully.");
      } else {
        await API.post("/products", payload);
        setSuccess("Product added successfully.");
      }

      setShowProductForm(false);
      setProductForm(emptyProduct);
      setEditingProductId(null);

      await loadDashboard();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save product."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProduct = async (productId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await API.delete(`/products/${productId}`);

      setSuccess("Product deleted successfully.");
      await loadDashboard();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete product."
      );
    }
  };

  const handleStatusChange = async (orderId, orderStatus) => {
    try {
      setError("");
      setSuccess("");

      await API.put(`/orders/admin/${orderId}/status`, {
        orderStatus,
      });

      setSuccess("Order status updated successfully.");
      await loadDashboard();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update order status."
      );
    }
  };

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  if (loading) {
    return (
      <div className="admin-loading">
        <RefreshCw className="admin-spin" size={28} />
        <p>Loading Admin Dashboard...</p>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div>
          <p className="admin-eyebrow">RENTEASE MANAGEMENT</p>
          <h1>Admin Dashboard</h1>
          <p>Manage your rental products and customer orders.</p>
        </div>

        <button className="admin-back-button" onClick={onBack}>
          Back to Store
        </button>
      </div>

      {error && <div className="admin-alert error">{error}</div>}
      {success && <div className="admin-alert success">{success}</div>}

      <div className="admin-tabs">
        <button
          className={activeTab === "overview" ? "active" : ""}
          onClick={() => setActiveTab("overview")}
        >
          <LayoutDashboard size={18} />
          Overview
        </button>

        <button
          className={activeTab === "products" ? "active" : ""}
          onClick={() => setActiveTab("products")}
        >
          <Package size={18} />
          Products
        </button>

        <button
          className={activeTab === "orders" ? "active" : ""}
          onClick={() => setActiveTab("orders")}
        >
          <ShoppingBag size={18} />
          Orders
        </button>
      </div>

      {activeTab === "overview" && (
        <section className="admin-overview">
          <div className="admin-stat-grid">
            <div className="admin-stat-card">
              <Package size={25} />
              <span>Total Products</span>
              <strong>{products.length}</strong>
            </div>

            <div className="admin-stat-card">
              <ShoppingBag size={25} />
              <span>Total Orders</span>
              <strong>{orders.length}</strong>
            </div>

            <div className="admin-stat-card">
              <LayoutDashboard size={25} />
              <span>Pending Orders</span>
              <strong>
                {orders.filter((order) => order.orderStatus === "Pending").length}
              </strong>
            </div>

            <div className="admin-stat-card">
              <Package size={25} />
              <span>Out of Stock</span>
              <strong>
                {products.filter((product) => Number(product.stock) <= 0).length}
              </strong>
            </div>
          </div>

          <div className="admin-section-heading">
            <div>
              <h2>Recent Orders</h2>
              <p>Latest customer rental orders.</p>
            </div>

            <button onClick={() => setActiveTab("orders")}>
              View All
            </button>
          </div>

          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {orders.slice(0, 5).map((order) => (
                  <tr key={order._id}>
                    <td>{order.orderNumber}</td>
                    <td>{order.user?.name || "Customer"}</td>
                    <td>{formatCurrency(order.totalAmount)}</td>
                    <td>
                      <span className="admin-status">
                        {order.orderStatus}
                      </span>
                    </td>
                  </tr>
                ))}

                {orders.length === 0 && (
                  <tr>
                    <td colSpan="4">No orders available yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {activeTab === "products" && (
        <section className="admin-section">
          <div className="admin-section-heading">
            <div>
              <h2>Product Management</h2>
              <p>Add, edit and remove rental products.</p>
            </div>

            <button className="admin-primary-button" onClick={openAddForm}>
              <Plus size={18} />
              Add Product
            </button>
          </div>

          <div className="admin-product-grid">
            {products.map((product) => (
              <div className="admin-product-card" key={product._id}>
                {product.image && (
                  <img src={product.image} alt={product.name} />
                )}

                <div className="admin-product-info">
                  <span>{product.category}</span>
                  <h3>{product.name}</h3>
                  <p>
                    {formatCurrency(product.pricePerMonth)} / month
                  </p>
                  <p>Stock: {product.stock}</p>
                  <p>
                    {product.available ? "Available" : "Unavailable"}
                  </p>

                  <div className="admin-product-actions">
                    <button onClick={() => openEditForm(product)}>
                      <Pencil size={16} />
                      Edit
                    </button>

                    <button
                      className="delete"
                      onClick={() => handleDeleteProduct(product._id)}
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {products.length === 0 && (
              <p>No products found.</p>
            )}
          </div>
        </section>
      )}

      {activeTab === "orders" && (
        <section className="admin-section">
          <div className="admin-section-heading">
            <div>
              <h2>Order Management</h2>
              <p>View customer orders and update their status.</p>
            </div>
          </div>

          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Payment</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td>{order.orderNumber}</td>
                    <td>
                      {order.user?.name || "Customer"}
                      <br />
                      <small>{order.user?.email || ""}</small>
                    </td>
                    <td>
                      {order.items?.map((item) => item.name).join(", ")}
                    </td>
                    <td>{formatCurrency(order.totalAmount)}</td>
                    <td>{order.paymentMethod}</td>
                    <td>
                      <select
                        value={order.orderStatus}
                        disabled={
                          order.orderStatus === "Cancelled" ||
                          order.orderStatus === "Delivered"
                        }
                        onChange={(event) =>
                          handleStatusChange(order._id, event.target.value)
                        }
                      >
                        {statuses.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}

                {orders.length === 0 && (
                  <tr>
                    <td colSpan="6">No customer orders found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {showProductForm && (
        <div className="admin-modal-overlay">
          <div className="admin-product-modal">
            <div className="admin-modal-heading">
              <h2>{editingProductId ? "Edit Product" : "Add New Product"}</h2>

              <button onClick={() => setShowProductForm(false)}>
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleProductSubmit}>
              <label>
                Product Name
                <input
                  name="name"
                  value={productForm.name}
                  onChange={handleProductChange}
                  required
                />
              </label>

              <label>
                Description
                <textarea
                  name="description"
                  value={productForm.description}
                  onChange={handleProductChange}
                  required
                />
              </label>

              <label>
                Category
                <select
                  name="category"
                  value={productForm.category}
                  onChange={handleProductChange}
                >
                  <option>Furniture</option>
                  <option>Appliances</option>
                  <option>Electronics</option>
                  <option>Kitchen</option>
                </select>
              </label>

              <label>
                Monthly Rental Price (₹)
                <input
                  type="number"
                  name="pricePerMonth"
                  min="0"
                  value={productForm.pricePerMonth}
                  onChange={handleProductChange}
                  required
                />
              </label>

              <label>
                Security Deposit (₹)
                <input
                  type="number"
                  name="securityDeposit"
                  min="0"
                  value={productForm.securityDeposit}
                  onChange={handleProductChange}
                  required
                />
              </label>

              <label>
                Product Image URL
                <input
                  name="image"
                  value={productForm.image}
                  onChange={handleProductChange}
                  placeholder="https://example.com/image.jpg"
                />
              </label>

              <label>
                Stock Quantity
                <input
                  type="number"
                  name="stock"
                  min="0"
                  value={productForm.stock}
                  onChange={handleProductChange}
                  required
                />
              </label>

              <label className="admin-checkbox-label">
                <input
                  type="checkbox"
                  name="available"
                  checked={productForm.available}
                  onChange={handleProductChange}
                />
                Product is available for rental
              </label>

              <div className="admin-modal-actions">
                <button
                  type="button"
                  onClick={() => setShowProductForm(false)}
                >
                  Cancel
                </button>

                <button type="submit" disabled={saving}>
                  {saving
                    ? "Saving..."
                    : editingProductId
                    ? "Update Product"
                    : "Add Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;