import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreseQuantity,
} from "../Store/ProductSlice";

const useCart = (productData) => {
  const cartData = useSelector((store) => store.product.cart);
  const dispatch = useDispatch();
  const isProductInCart = cartData[productData?.id] ? true : false;

  function handleCart() {
    console.log("is called ");
    if (isProductInCart) {
      dispatch(removeFromCart(productData?.id));
    } else {
      dispatch(addToCart(productData));
    }
  }

  function increaseQuantity() {
    dispatch(increaseQuantity(productData?.id));
  }

  function decreaseQuantity() {
    dispatch(decreaseQuantity(productData?.id));
  }

  return { isProductInCart, handleCart, increaseQuantity, decreaseQuantity };
};

export default useCart;
