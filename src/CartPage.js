import { useContext } from "react";
import { CartContext } from "./CartContext";

function CartPage() {
  const { cartItems, updateQty, removeItem } = useContext(CartContext);

  // Agar cart empty ho
  if (cartItems.length === 0) {
    return <h2 style={{ padding: 40 }}>Cart is empty</h2>;
  }

  // Calculations
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const tax = Math.floor(subtotal * 0.18);
  const total = subtotal + tax;

  return (
    <div className="cart-page">
      <h1>Your Shopping Cart</h1>

      <div className="cart-layout">
        {/* LEFT SIDE – CART ITEMS */}
        <div className="cart-items">
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="cart-info">
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>

                <div className="qty-controls">
                  <button onClick={() => updateQty(item.id, item.quantity - 1)}>
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => updateQty(item.id, item.quantity + 1)}>
                    +
                  </button>
                </div>

                <p>
                  Subtotal: ₹{item.price * item.quantity}
                </p>
              </div>

              <button
                className="delete-btn"
                onClick={() => removeItem(item.id)}
              >
                🗑
              </button>
            </div>
          ))}
        </div>

        {/* RIGHT SIDE – SUMMARY */}
        <div className="summary">
          <h2>Summary</h2>
          <p>Subtotal: ₹{subtotal}</p>
          <p>Tax (18%): ₹{tax}</p>
          <h3>Total: ₹{total}</h3>
          <p className="warn">Please login for checkout</p>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
