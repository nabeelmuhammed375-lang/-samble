import React, { useState } from 'react';
import './App.css';
import products from './products';

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const addToCart = (product, priceObj) => {
    setCart(prev => {
      const existing = prev.find(
        item => item.product.id === product.id && item.priceObj.qty === priceObj.qty
      );
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id && item.priceObj.qty === priceObj.qty
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }
      return [...prev, { product, priceObj, qty: 1 }];
    });
    setSelectedProduct(null);
    setShowCart(true);
  };

  const removeFromCart = idx => {
    setCart(prev => prev.filter((_, i) => i !== idx));
  };

  return (
    <div className="app-bg">
      <header className="header">
        <h1>Premium E-Commerce</h1>
        <button className="cart-btn" onClick={() => setShowCart(!showCart)}>
          🛒 Cart ({cart.reduce((a, c) => a + c.qty, 0)})
        </button>
      </header>
      <main>
        <div className="product-grid">
          {products.map(product => (
            <div
              className="product-card"
              key={product.id}
              onClick={() => setSelectedProduct(product)}
            >
              <img src={product.image} alt={product.name} className="product-img" />
              <h3>{product.name}</h3>
              <p className="product-price">
                ₹{product.price[0].value}
                <span className="product-qty"> / {product.price[0].qty}</span>
              </p>
            </div>
          ))}
        </div>
        {selectedProduct && (
          <ProductModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddToCart={addToCart}
          />
        )}
        {showCart && (
          <Cart cart={cart} removeFromCart={removeFromCart} onClose={() => setShowCart(false)} />
        )}
      </main>
    </div>
  );
}

function ProductModal({ product, onClose, onAddToCart }) {
  const [selected, setSelected] = useState(product.price[0]);
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <img src={product.image} alt={product.name} className="modal-img" />
        <h2>{product.name}</h2>
        <div className="modal-price">
          {product.price.length > 1 ? (
            <select
              value={selected.qty}
              onChange={e =>
                setSelected(product.price.find(p => p.qty === e.target.value))
              }
            >
              {product.price.map((p, i) => (
                <option key={i} value={p.qty}>
                  {p.qty} – ₹{p.value}
                </option>
              ))}
            </select>
          ) : (
            <span>
              {selected.qty} – ₹{selected.value}
            </span>
          )}
        </div>
        <ul>
          {product.details.map((d, i) => (
            <li key={i}>{d}</li>
          ))}
        </ul>
        {product.ingredients && (
          <p>
            <b>Ingredients:</b> {product.ingredients}
          </p>
        )}
        {product.usage && (
          <p>
            <b>Usage:</b> {product.usage}
          </p>
        )}
        <button className="add-btn" onClick={() => onAddToCart(product, selected)}>
          Add to Cart
        </button>
        <button className="close-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

function Cart({ cart, removeFromCart, onClose }) {
  const total = cart.reduce((sum, item) => sum + item.priceObj.value * item.qty, 0);
  return (
    <div className="cart-modal-overlay" onClick={onClose}>
      <div className="cart-modal-content" onClick={e => e.stopPropagation()}>
        <h2>Your Cart</h2>
        {cart.length === 0 ? (
          <p>Cart is empty.</p>
        ) : (
          <ul>
            {cart.map((item, idx) => (
              <li key={idx} className="cart-item">
                <span>
                  {item.product.name} ({item.priceObj.qty}) x {item.qty}
                </span>
                <span>₹{item.priceObj.value * item.qty}</span>
                <button className="remove-btn" onClick={() => removeFromCart(idx)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className="cart-total">Total: ₹{total}</div>
        <button className="close-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

export default App;
