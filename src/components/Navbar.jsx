import { useState } from "react";

function Navbar({
  cartCount,
  onCartClick,
}) {
  const [menuOpen, setMenuOpen] =
    useState(false);

  return (
    <header className="navbar">
      <div className="container nav-container">

        <a href="#" className="logo">
          Shop<span>ly</span>
        </a>

        <button
          className="mobile-menu-button"
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
        >
          ☰
        </button>

        <nav
          className={`nav-links ${
            menuOpen ? "open" : ""
          }`}
        >
          <a href="#home">Home</a>

          <a href="#products">Shop</a>

          <a href="#categories">Categories</a>

          <a href="#about">About</a>
        </nav>

        <div className="nav-actions">
          <button
            className="cart-button"
            onClick={onCartClick}
          >
            🛒

            {cartCount > 0 && (
              <span className="cart-count">
                {cartCount}
              </span>
            )}
          </button>
        </div>

      </div>
    </header>
  );
}

export default Navbar;