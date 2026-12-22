import { useState } from "react";
import {
  ShoppingCart,
  User,
  Menu,
  X,
  Sofa,
  ClipboardList,
  LogOut,
  LayoutDashboard,
} from "lucide-react";

function Navbar({
  cartCount,
  onCartClick,
  onOrdersClick,
  onLoginClick,
  onAdminClick,
  currentUser,
  onLogout,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const isAdmin =
    String(currentUser?.role || "").trim().toLowerCase() === "admin";

  return (
    <nav className="navbar">
      <div className="nav-container">
        <a href="/" className="logo">
          <Sofa size={28} />
          <span>
            Rent<span className="logo-highlight">Ease</span>
          </span>
        </a>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="/" onClick={() => setMenuOpen(false)}>
            Home
          </a>

          <a href="#categories" onClick={() => setMenuOpen(false)}>
            Categories
          </a>

          <a href="#products" onClick={() => setMenuOpen(false)}>
            Products
          </a>

          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>
            How It Works
          </a>

          {currentUser && (
            <button
              className="nav-orders-button"
              onClick={() => {
                setMenuOpen(false);
                onOrdersClick();
              }}
            >
              <ClipboardList size={17} />
              My Orders
            </button>
          )}

          {isAdmin && (
            <button
              className="nav-orders-button"
              onClick={() => {
                setMenuOpen(false);
                onAdminClick();
              }}
            >
              <LayoutDashboard size={17} />
              Admin Dashboard
            </button>
          )}
        </div>

        <div className="nav-actions">
          <button
            className="icon-button navbar-cart"
            onClick={onCartClick}
            aria-label="Open shopping cart"
          >
            <ShoppingCart size={21} />

            {cartCount > 0 && (
              <span className="navbar-cart-badge">{cartCount}</span>
            )}
          </button>

          {currentUser ? (
            <>
              <span className="navbar-user-name">
                <User size={17} />
                {currentUser.name}
              </span>

              <button className="login-button" onClick={onLogout}>
                <LogOut size={17} />
                Logout
              </button>
            </>
          ) : (
            <button className="login-button" onClick={onLoginClick}>
              <User size={18} />
              Login
            </button>
          )}
        </div>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;