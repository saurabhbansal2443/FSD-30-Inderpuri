import React from "react";
import Home from "./Screens/Home";
import Cart from "./Screens/Cart";
import Wishlist from "./Screens/Wishlist";
import Category from "./Screens/Category";
import Pdp from "./Screens/Pdp";
import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/product/:id" element={<Pdp />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/category/:slug" element={<Category />} />
    </Routes>
  );
};

export default App;
