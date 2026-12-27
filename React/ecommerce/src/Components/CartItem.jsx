import React from "react";
import useCart from "../Hooks/useCart";

const CartItem = ({ cartData }) => {
  let { data, quantity } = cartData;
  let { handleCart, increaseQuantity, decreaseQuantity } = useCart(data);
  let { title } = data;
  return (
    <div className="border-2 border-amber-400">
      <h1>{title}</h1>
      <button onClick={increaseQuantity}>+</button>
      <p>{quantity}</p>
      <button onClick={decreaseQuantity}>-</button>
      <br />
      <button onClick={handleCart}>Remove</button>
    </div>
  );
};

export default CartItem;
