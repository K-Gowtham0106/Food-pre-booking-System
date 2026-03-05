import { useNavigate } from "react-router-dom";
import "./menu.css";
import image1 from "../assets/image.jpg";
import image2 from "../assets/img.jpg";
import image3 from "../assets/img1.jpg";
import image4 from "../assets/img2.jpg"; 
import image5 from "../assets/img3.jpg";
import image6 from "../assets/img4.jpg";

function Menu({ cart, setCart }) {
  const navigate = useNavigate();

  const menuItems = [
    { id: 1, name: "Veg Meals", price: 80, rating: 4.3, image: image1 },
    { id: 2, name: "Chicken Biryani", price: 120, rating: 4.6, image: image2 },
    { id: 3, name: "Tea", price: 15, rating: 4.0, image: image3 },
    { id: 4, name: "Coffee", price: 20, rating: 4.2, image: image4 },
    { id: 5, name: "Paneer Butter Masala", price: 150, rating: 4.5, image: image5 },
    { id: 6, name: "Masala Dosa", price: 50, rating: 4.1, image: image6 },
  ];

  const addToCart = (item) => {
    const existingItem = cart.find((i) => i.id === item.id);

    if (existingItem) {
      const updatedCart = cart.map((i) =>
        i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
      );
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  return (
    <div className="menu-container">
      <h2 className="menu-title">🍽 Popular Dishes</h2>

      <div className="menu-grid">
        {menuItems.map((item) => (
          <div key={item.id} className="food-card">

            <img
              src={item.image}
              alt={item.name}
              className="food-image"
            />

            <div className="food-info">
              <h3>{item.name}</h3>

              <div className="food-rating">
                ⭐ {item.rating}
              </div>

              <div className="food-bottom">
                <span className="food-price">₹{item.price}</span>

                <button
                  className="add-btn"
                  onClick={() => addToCart(item)}
                >
                  ADD
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

      <button
        className="cart-btn"
        onClick={() => navigate("/cart")}
      >
        Go To Cart ({cart.length})
      </button>
    </div>
  );
}

export default Menu;