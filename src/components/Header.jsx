import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaHeart } from 'react-icons/fa';

const Header = () => {
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  useEffect(() => {
    const cartCount = localStorage.getItem('cartCount') || 0;
    const wishlistCount = localStorage.getItem('wishlistCount') || 0;
    setCartCount(Number(cartCount));
    setWishlistCount(Number(wishlistCount));
  }, []);

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark" style={{ backgroundColor: '#4B0082' }}>
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/" style={{ fontSize: '24px', color: 'white' }}>
            FreshKart 🛒
          </Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/" style={{ fontSize: '18px', color: 'white' }}>Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/About" style={{ fontSize: '18px', color: 'white' }}>About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/products" style={{ fontSize: '18px', color: 'white' }}>Product</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/signup" style={{ fontSize: '18px', color: 'white' }}>Sign Up</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/login" style={{ fontSize: '18px', color: 'white' }}>Login</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/wishlist" style={{ fontSize: '18px', color: 'white' }}>
                  <FaHeart className="me-1" /> Wishlist
                  {wishlistCount > 0 && <span className="badge bg-warning ms-1">{wishlistCount}</span>}
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/cart" style={{ fontSize: '18px', color: 'white' }}>
                  <FaShoppingCart className="me-1" /> Cart
                  {cartCount > 0 && <span className="badge bg-warning ms-1">{cartCount}</span>}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Header;
