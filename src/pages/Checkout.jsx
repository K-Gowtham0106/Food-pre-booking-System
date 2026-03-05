import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./checkout.css";

import gpayImg from "../assets/gpay.png";   // add your image
import phonepeImg from "../assets/phonepe.png";
import paytmImg from "../assets/paytm.png";

function Checkout({ cart, setCart }) {

  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("");
  const [upiApp, setUpiApp] = useState("");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handlePayment = () => {

    if (!paymentMethod) {
      alert("Select payment method");
      return;
    }

    if (paymentMethod === "UPI" && !upiApp) {
      alert("Select UPI App");
      return;
    }

    alert("Payment Successful ✅");

    setCart([]);
    navigate("/token");
  };

  return (
    <div className="checkout-container">
      <h2>💳 Checkout</h2>
      <h3>Total: ₹{total}</h3>

      <div className="payment-section">

        {/* CASH */}
        <label className="payment-option">
          <input
            type="radio"
            name="payment"
            value="Cash"
            onChange={(e) => {
              setPaymentMethod(e.target.value);
              setUpiApp("");
            }}
          />
          💵 Cash on Delivery
        </label>

        {/* UPI */}
        <label className="payment-option">
          <input
            type="radio"
            name="payment"
            value="UPI"
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          📱 UPI
        </label>

        {/* UPI OPTIONS */}
        {paymentMethod === "UPI" && (
          <div className="upi-options">

            <div
              className={`upi-card ${upiApp === "GPay" ? "active" : ""}`}
              onClick={() => setUpiApp("GPay")}
            >
              <img src={gpayImg} alt="GPay" className="upi-image" />
              <p>GPay</p>
            </div>

            <div
              className={`upi-card ${upiApp === "PhonePe" ? "active" : ""}`}
              onClick={() => setUpiApp("PhonePe")}
            >
              <img src={phonepeImg} alt="PhonePe" className="upi-image" />
              <p>PhonePe</p>
            </div>

            <div
              className={`upi-card ${upiApp === "Paytm" ? "active" : ""}`}
              onClick={() => setUpiApp("Paytm")}
            >
              <img src={paytmImg} alt="Paytm" className="upi-image" />
              <p>Paytm</p>
            </div>

          </div>
        )}

        {/* CARD */}
        <label className="payment-option">
          <input
            type="radio"
            name="payment"
            value="Card"
            onChange={(e) => {
              setPaymentMethod(e.target.value);
              setUpiApp("");
            }}
          />
          💳 Card Payment
        </label>

      </div>

      <button className="pay-btn" onClick={handlePayment}>
        Pay Now
      </button>
    </div>
  );
}

export default Checkout;