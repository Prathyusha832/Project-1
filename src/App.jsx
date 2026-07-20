import React, { useState } from "react";
import Navbar from "./Task1/Navbar";
import ProductList from "./Task1/ProductList";
import Cart from "./Task1/Cart";

function App() {
  const [cart, setCart] = useState([]);

  return (
    <>
      <Navbar cartCount={cart.length} />
      <ProductList cart={cart} setCart={setCart} />
      <Cart cart={cart} setCart={setCart} />
    </>
  );
}

export default App;