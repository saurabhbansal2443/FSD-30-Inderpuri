import React from "react";
import Navbar from "../Components/Navbar";
import { useSelector } from "react-redux";
import CartItem from "../Components/CartItem";

const Cart = () => {
  const cartData = useSelector((store) => store.product.cart);
  const cartArray = Object.values(cartData);

  return (
    <div>
      <Navbar />
      {cartArray.map(function (cartObj) {
        return <CartItem cartData={cartObj}></CartItem>;
      })}
    </div>
  );
};

export default Cart;
