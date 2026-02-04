import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "./CartContext";
import productsData from "./products.json";

function ShopPage() {
  const [products, setProducts] = useState([]);
  const { addToCart, cartItems } = useContext(CartContext);

  // JSON file se data load
  useEffect(() => {
    setProducts(productsData);
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <h2>EduShop</h2>
        <input placeholder="Search products..." />
        <Link to="/login">Login</Link>
        <Link to="/cart">🛒 {cartItems.length}</Link>
      </nav>

      {/* PRODUCTS */}
      <div className="product-grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <Link to={`/product/${p.id}`}>
              <img src={p.image} alt={p.name} />
              <h4>{p.name}</h4>
            </Link>

            <p>₹{p.price}</p>

            {!p.inStock && (
              <p style={{ color: "red", fontSize: 13 }}>
                Out of Stock
              </p>
            )}

            <button
              disabled={!p.inStock}
              onClick={() => addToCart(p)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default ShopPage;
