import React from "react";
import useCart from "../Hooks/useCart";

const CartItem = ({ cartData }) => {
  let { data, quantity } = cartData;
  let { handleCart, incQuantity, decQuantity } = useCart(data);
  let { title } = data;
  return (
    <div className="border-2 border-amber-400">
      <h1>{title}</h1>
      <button onClick={incQuantity}>+</button>
      <p>{quantity}</p>
      <button onClick={decQuantity}>-</button>
      <br />
      <button onClick={handleCart}>Remove</button>
    </div>
  );
};

export default CartItem;
