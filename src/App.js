import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import About from './components/About';
import SignUp from './pages/SignUp';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import Product from './pages/Product';
import Main from './pages/Main';

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  // Load counts from localStorage on component mount
  useEffect(() => {
    const cartCountFromStorage = localStorage.getItem('cartCount') || 0;
    const wishlistCountFromStorage = localStorage.getItem('wishlistCount') || 0;
    setCartCount(Number(cartCountFromStorage));
    setWishlistCount(Number(wishlistCountFromStorage));
  }, []);

  return (
    <>
      <Header cartCount={cartCount} wishlistCount={wishlistCount} />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/about" element={<About />} />
        <Route 
          path="/products" 
          element={<Product setCartCount={setCartCount} setWishlistCount={setWishlistCount} />} 
        />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
