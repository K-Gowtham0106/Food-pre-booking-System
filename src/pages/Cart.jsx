import { useNavigate } from "react-router-dom";
import "./cart.css";

function Cart({ cart, setCart }) {

  const navigate = useNavigate();   // ✅ correct place

  const increaseQty = (id) => {
    setCart(cart.map(item =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ));
  };

  const decreaseQty = (id) => {
    setCart(cart.map(item =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ));
  };

  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <h2 className="cart-title">🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        cart.map(item => (
          <div key={item.id} className="cart-card">

            <div className="cart-item-info">
              <h3>{item.name}</h3>
              <div className="cart-price">
                ₹{item.price} × {item.quantity}
              </div>
            </div>

            <div className="quantity-box">
              <button className="qty-btn" onClick={() => decreaseQty(item.id)}>-</button>
              <span className="qty-count">{item.quantity}</span>
              <button className="qty-btn" onClick={() => increaseQty(item.id)}>+</button>
            </div>

            <button
              className="remove-btn"
              onClick={() => removeItem(item.id)}
            >
              Remove
            </button>

          </div>
        ))
      )}

      <div className="cart-summary">
        <div className="total-text">Total: ₹{total}</div>

        <button
          className="checkout-btn"
          onClick={() => navigate("/checkout")}
        >
          Proceed to Checkout
        </button>

      </div>

    </div>
  );
}

export default Cart;