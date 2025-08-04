import React, { useState, useEffect } from 'react';
import './App.css';
import './Product.css';
import { useNavigate } from 'react-router-dom';
import { loadCart, saveCart } from './CartHelper'; // Import cartHelper functions




function ProductCard({ product, addToCart }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  

  return (
    <div className="product-card">
      <div className="image-container">
        {!imageLoaded && !imageError && (
          <div className="image-placeholder">Loading...</div>
        )}
        <img 
          src={product.Image} 
          alt={product.Product_name} 
          className={`product-image ${imageLoaded ? 'loaded' : ''}`}
          onLoad={() => setImageLoaded(true)}
          onError={() => {
            setImageError(true);
            setImageLoaded(true);
          }}
        />
        {imageError && (
          <div className="image-error">Image not available</div>
        )}
        <div className="price-overlay">
          ${product.Product_price.toFixed(2)}
        </div>
      </div>
      <h3 className="product-name">{product.Product_name}</h3>
      <p className="product-description">{product.Description}</p>
      <button 
        className="add-to-cart-button"
        onClick={() => {
          addToCart(product);
          // Show a brief "Added to cart" message
          const button = document.activeElement;
          const originalText = button.textContent;
          button.textContent = 'Added to Cart!';
          setTimeout(() => {
            button.textContent = originalText;
          }, 1000);
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}

function Cart({ cart, updateQuantity, removeFromCart , isLoggedIn}) {
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Animate cart icon when items are added
    if (cart.length > 0) {
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 500);
    }
  }, [cart.length]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.Product_price * item.quantity), 0);

  const checkoutHandler = () => {
    if(!isLoggedIn){
      console.log(isLoggedIn);
      alert('Please Log in to Proceed checkout!!!');
      return;
    }
    if (cart.length === 0) {
      alert('Your cart is empty');
      return;
    }
    navigate('/checkout');
  };

  return (
    <div className="cart">
      <div className="cart-icon-container">
        <img
          src="assets/img/cart3.png"
          alt="Cart"
          className={`cart-icon ${isAnimating ? 'bounce' : ''}`}
          onClick={() => setIsVisible(!isVisible)}
        />
        {totalItems > 0 && (
          <span className="cart-badge">{totalItems}</span>
        )}
      </div>

      {isVisible && (
        <div className="cart-dropdown" style={{ boxShadow: "0 8px 16px rgba(0, 0, 0, 0.3)" }}>
          <h2>Shopping Cart</h2>

          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <>
              {cart.map(item => (
                <div key={item.Product_id} className="cart-item">
                  <div className="item-details">
                    <span className="item-name">{item.Product_name}</span>
                    <span className="item-price">${(item.Product_price * item.quantity).toFixed(2)}</span>
                  </div>
                  <div className="quantity-controls">
                    <button
                      className="quantity-btn"
                      onClick={() => updateQuantity(item.Product_id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      -
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button
                      className="quantity-btn"
                      onClick={() => updateQuantity(item.Product_id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="remove-button p-2"
                    style={{ borderRadius: '5px' }}
                    onClick={() => {
                      if (window.confirm('Remove this item from cart?')) {
                        removeFromCart(item.Product_id);
                      }
                    }}
                  >
                    Remove
                  </button>
                </div>
              ))}

              <div className="cart-summary">
                <div className="cart-total">
                  <span>Total Items:</span>
                  <span>{totalItems}</span>
                </div>
                <div className="cart-total">
                  <strong>Total Price:</strong>
                  <strong>${totalPrice.toFixed(2)}</strong>
                </div>
              </div>

              <button
                className="proceed-to-checkout-button mt-3 p-2"
                onClick={checkoutHandler}
                style={{ borderRadius: '5px', border: '0px', color: '#fff' }}
              >
                Proceed to Checkout
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

function Products(isLoggedIn) {
  const [cart, setCart] = useState(loadCart());
  const [products, setProducts] = useState([]);



  useEffect(() => {
    saveCart(cart);
  }, [cart]);

// API FETCH PRODUCTS
const fetchProducts = async () => {

try {
  const result = await fetch('http://localhost:5000/products');
  const data = await result.json();
  setProducts(data.results);
} catch (error) {
  console.log(error);
}
}

useEffect(() => {
  fetchProducts();
}, [])


  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.Product_id === product.Product_id);
      if (existingItem) {
        return prevCart.map(item =>
          item.Product_id === product.Product_id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId, newQuantity) => {
    setCart(prevCart =>
      prevCart
        .map(item =>
          item.Product_id === productId ? { ...item, quantity: Math.max(newQuantity, 0) } : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.Product_id !== productId));
  };

  // Filter products based on search term
  // const filteredProducts = products.filter(product => 
  //   product.name.toLowerCase().includes(searchTerm.toLowerCase())
  // );

  return (
    <div>
      <div className="container-fluid bg-primary py-5 mb-5 hero-header">
        <div className="container py-5">
          <div className="row justify-content-center py-5">
            <div className="col-lg-10 pt-lg-5 mt-lg-5 text-center">
              <h1 className="display-3 text-white animated slideInDown">
                Products
              </h1>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb justify-content-center">
                  <li className="breadcrumb-item">
                    <a href="/">Home</a>
                  </li>
                  <li className="breadcrumb-item text-white active" aria-current="page">
                    Products
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </div>
      
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
            <h6 className="section-title bg-white text-center text-primary px-3">
              Products
            </h6>
            <h1 className="mb-5">Travel Essentials</h1>

            {/* Search Controls */}
            {/* <div className="filters mb-4">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div> */}

            <header className="app-header">
              <Cart cart={cart} updateQuantity={updateQuantity} removeFromCart={removeFromCart} isLoggedIn={isLoggedIn}/>
            </header>

            <div className="app">
              <main className="product-list">
                {products.length > 0 ? (
                  products.map(product => (
                    <ProductCard key={product.Product_id} product={product} addToCart={addToCart} />
                  ))
                ) : (
                  <p>No products found matching your criteria.</p>
                )}
              </main>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Products;