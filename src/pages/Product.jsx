import React, { useState } from 'react';
import { Link } from 'react-router-dom';
// Imports
import Apple from '../assets/images/apple.jpg';
import Orange from '../assets/images/orange.jpg';
import Lemon from '../assets/images/Lemon.jpg';
import Milk from '../assets/images/MIlk.jpg';
import Mango from '../assets/images/Mango.jpg';
import Grape from '../assets/images/Grapes.jpg';
import Pineapple from '../assets/images/Pineapple.jpg';
import Banana from '../assets/images/Banana.jpg';
import Tomato from '../assets/images/Tomato.jpg';
import Spinach from '../assets/images/Spinach.jpg';
import Cheese from '../assets/images/Cheese.jpg';
import Tofu from '../assets/images/Tofu.jpg';
import Butter from '../assets/images/Butter.jpg';
import Dairymilk from '../assets/images/Dairymilk.jpg';
import Yogurt from '../assets/images/Yogurt.jpg';
import Cucumber from '../assets/images/Cucumber.jpg';
import Potato from '../assets/images/Potato.jpg';
import Almond from '../assets/images/Almond.jpg';
import Walnet from '../assets/images/Walnet.jpg';
import Chiaseed from '../assets/images/Chiaseed.jpg';
//import Rice from '../assets/images/basmathi.jpg';
import Flour from '../assets/images/Flour.jpg';
import Oliveoil from '../assets/images/Oliveoil.jpg';
import Oats from '../assets/images/Oats.jpg';
import Cocoapowder from '../assets/images/Cocoapowder.jpg';
import Icecream from '../assets/images/Icecream.jpg';
//import Carrot from '../assets/images/Ca.jpg';
import Conditioner from '../assets/images/Conditioner.jpg';
import Scent from '../assets/images/Scent.jpg';
import Brush from '../assets/images/Brush.jpg';
import Facewash from '../assets/images/Facewash.jpg';
import Facecream from '../assets/images/Facecream.jpg';
import Dettol from '../assets/images/Dettol.jpg';
import Lizol from '../assets/images/Lizol.jpg';

import { FaShoppingCart, FaHeart } from 'react-icons/fa';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Dummy product data
const dummyProducts = [
  { id: 1, name: "Apple", category: "Fruits", price: 100, img: Apple, description: "Fresh and juicy apples, packed with nutrients." },
  { id: 2, name: "Orange", category: "Fruits", price: 80, img: Orange, description: "Sweet and tangy oranges full of vitamin C." },
  { id: 3, name: "Lemon", category: "Fruits", price: 40, img: Lemon, description: "Fresh lemons to add zing to your dishes." },
  { id: 4, name: "Pineapple", category: "Fruits", price: 90, img: Pineapple, description: "Tropical pineapple, juicy and flavorful." },
  { id: 5, name: "Grape", category: "Fruits", price: 120, img: Grape, description: "Fresh grapes, sweet and ready to snack." },
  { id: 6, name: "Mango", category: "Fruits", price: 150, img: Mango, description: "King of fruits! Juicy and aromatic mangoes." },
  { id: 7, name: "Milk", category: "Dairy", price: 60, img: Milk, description: "Rich and creamy milk for strong bones." },
  { id: 8, name: "Cheese", category: "Dairy", price: 150, img: Cheese, description: "Delicious cheese for your meals." },
  { id: 9, name: "Butter", category: "Dairy", price: 120, img: Butter, description: "Smooth butter, perfect for cooking and baking." },
  { id: 10, name: "yogurt", category: "Dairy", price: 70, img: Yogurt, description: "Healthy yogurt rich in probiotics." },
  { id: 11, name: "Tofu", category: "Dairy", price: 180, img: Tofu, description: "Soft tofu, a great protein source." },
  { id: 12, name: "Dairy Milk", category: "Snacks", price: 80, img: Dairymilk, description: "Delicious Dairy Milk chocolate bar." },
  { id: 13, name: "Ghee", category: "Dairy", price: 250, img: Cheese, description: "Pure desi ghee, perfect for cooking." },
  { id: 14, name: "Tomato", category: "Vegetables", price: 30, img: Tomato, description: "Fresh and juicy tomatoes." },
  { id: 15, name: "Spinach", category: "Vegetables", price: 30, img: Spinach, description: "Fresh spinach for your salads." },
  { id: 16, name: "Cucumber", category: "Vegetables", price: 25, img: Cucumber, description: "Cool and crunchy cucumber." },
 // { id: 17, name: "Carrot", category: "Vegetables", price: 20, img: Ca, description: "Bright carrots packed with vitamins." },
  { id: 18, name: "Potato", category: "Vegetables", price: 20, img: Potato, description: "Starchy potatoes for versatile cooking." },
  { id: 19, name: "Almond", category: "Nuts", price: 200, img: Almond, description: "Healthy almonds rich in nutrients." },
  { id: 20, name: "Walnut", category: "Nuts", price: 220, img: Walnet, description: "Crunchy walnuts good for brain health." },
  { id: 21, name: "Chia Seeds", category: "Nuts", price: 180, img: Chiaseed, description: "High fiber chia seeds for a healthy diet." },
  { id: 22, name: "Icecream", category: "Dairy", price: 60, img: Icecream, description: "Premium quality rice for daily meals." },
  { id: 23, name: "Flour", category: "Groceries", price: 40, img: Flour, description: "Pure flour for baking and cooking." },
  { id: 24, name: "Olive Oil", category: "Groceries", price: 300, img: Oliveoil, description: "Heart-healthy olive oil for your dishes." },
  { id: 25, name: "Oats", category: "Groceries", price: 120, img: Oats, description: "Healthy oats, perfect for breakfast." },
  { id: 26, name: "Cocoa Powder", category: "Groceries", price: 250, img: Cocoapowder, description: "Rich cocoa powder for baking and desserts." },
 { id: 27, name: "Banana", category: "Fruits", price: 100, img: Banana, description: "Fresh Banana's, packed with nutrients." },
 { id: 28, name: "Conditioner", category: "Toiletries", price: 120, img: Conditioner, description: "Conditioner for healthy, soft hair." },
 { id: 29, name: "Facewash", category: "Cosmetics", price: 100, img: Facewash, description: "Gentle face wash for a fresh, clean face." },
 { id: 30, name: "Facecream", category: "Cosmetics", price: 200, img: Facecream, description: "Nourishing face cream for smooth and glowing skin." },
 { id: 31, name: "Dettol", category: "Toiletries", price: 90, img: Dettol, description: "Antiseptic liquid for first aid and hygiene." },
 { id: 32, name: "Lizol", category: "Toiletries", price: 120, img: Lizol, description: "Strong disinfectant for home cleaning." },
 { id: 33, name: "Brush", category: "Toiletries", price: 30, img: Brush, description: "Toothbrush for effective oral care." },
 { id: 34, name: "Scent", category: "Cosmetics", price: 250, img: Scent, description: "Long-lasting fragrance for everyday freshness." },
 
];
function Product({ setCartCount, setWishlistCount }) {
  const [search, setSearch] = useState('');

  // Handle adding products to the cart
  const handleAddToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    toast.success(`${product.name} added to Cart!`);
  };

  // Handle adding products to the wishlist
  const handleAddToWishlist = (product) => {
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    wishlist.push(product);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
    toast.success(`${product.name} added to Wishlist!`);
  };

  
  const updateCartCount = () => {
    const cartCount = JSON.parse(localStorage.getItem('cart'))?.length || 0;
    localStorage.setItem('cartCount', cartCount);
    setCartCount(cartCount);
  };

 
  const updateWishlistCount = () => {
    const wishlistCount = JSON.parse(localStorage.getItem('wishlist'))?.length || 0;
    localStorage.setItem('wishlistCount', wishlistCount);
    setWishlistCount(wishlistCount);
  };

  
  const filteredProducts = dummyProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase())
  );

  // Group products by category
  const groupedProducts = filteredProducts.reduce((groups, product) => {
    if (!groups[product.category]) {
      groups[product.category] = [];
    }
    groups[product.category].push(product);
    return groups;
  }, {});

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4 text-primary">Explore Our Fresh & Premium Products</h2>

      {/* Search Bar */}
      <div className="mb-4 text-center">
        <input
          type="text"
          className="form-control d-inline w-50"
          placeholder="Search Products / Categories"
          value={search} // Bind the input value to the state
          onChange={(e) => setSearch(e.target.value)} // Update state on input change
          style={{ borderRadius: '30px', padding: '12px', fontSize: '18px' }}
        />
      </div>

      {/* Displaying products grouped by category */}
      {Object.keys(groupedProducts).map((category) => (
        <div key={category}>
          <h3 className="text-primary" style={{ textAlign: 'left', fontWeight: 'bold', paddingLeft: '20px' }}>{category}</h3>
          <br />
          <div className="row">
            {groupedProducts[category].map((product) => (
              <div key={product.id} className="col-md-3 mb-4">
                <div className="card h-100 shadow-sm border-0 rounded-lg overflow-hidden">
                  <img
                    src={product.img}
                    className="card-img-top"
                    alt={product.name}
                    style={{ objectFit: 'cover', height: '200px' }}
                  />
                  <div className="card-body text-center">
                    <h5 className="card-title" style={{ color: '#4B0082', fontWeight: 'bold' }}>{product.name}</h5>
                    <p className="card-text text-muted">{product.description}</p>
                    <p className="card-text text-dark" style={{ fontSize: '18px', fontWeight: 'bold' }}>₹{product.price}</p>
                    <Link to={`/product/${product.id}`} className="btn btn-info btn-sm m-1" style={{ backgroundColor: '#4B0082', border: 'none', color: 'white' }}>View Details</Link>
                    <button
                      className="btn btn-success btn-sm m-1"
                      style={{ backgroundColor: '#4B0082', border: 'none', color: 'white' }}
                      onClick={() => handleAddToCart(product)}
                    >
                      <FaShoppingCart /> Add to Cart
                    </button>
                    <button
                      className="btn btn-outline-danger btn-sm m-1"
                      onClick={() => handleAddToWishlist(product)}
                    >
                      <FaHeart /> Add to Wishlist
                    </button>
                  </div>
                  <div className="card-footer text-center">
                    <p className="text-muted small">Category: {product.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Toast Container for notifications */}
      <ToastContainer position="top-right" autoClose={5000} hideProgressBar newestOnTop />
    </div>
  );
}

export default Product;
