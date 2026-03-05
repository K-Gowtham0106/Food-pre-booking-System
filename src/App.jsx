import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Menu from "./pages/menu";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Token from "./pages/Token";

function App() {
  const [cart, setCart] = useState([]);

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/menu" element={<Menu cart={cart} setCart={setCart} />} />
      <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
      <Route path="/checkout" element={<Checkout cart={cart} setCart={setCart} />} />
      <Route path="/token" element={<Token />} />
    </Routes>
  );
}

export default App;