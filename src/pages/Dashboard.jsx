import { useNavigate } from "react-router-dom";
import "./dashboard.css";

function Dashboard({ cart }) {

  const navigate = useNavigate();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="dashboard-container">
      <h2>📊 Dashboard</h2>

      <div className="dashboard-cards">

        <div className="card">
          <h3>🛒 Cart Items</h3>
          <p>{totalItems}</p>
        </div>

        <div className="card">
          <h3>💰 Total Amount</h3>
          <p>₹{totalAmount}</p>
        </div>

        <div className="card">
          <h3>📦 Orders</h3>
          <p>3</p>
        </div>

      </div>

      <div className="dashboard-buttons">
        <button onClick={() => navigate("/menu")}>Go to Menu</button>
        <button onClick={() => navigate("/cart")}>View Cart</button>
      </div>
    </div>
  );
}

export default Dashboard;