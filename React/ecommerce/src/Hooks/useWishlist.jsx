import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addToWishlist, removeFromWishlist } from "../Store/ProductSlice";

const useWishlist = (productData) => {
  const wishlistData = useSelector((store) => store.product.wishlist);
  const dispatch = useDispatch();
  const isProductInWishlist = wishlistData[productData?.id] ? true : false;

  function handleWishlist() {
    if (isProductInWishlist) {
      dispatch(removeFromWishlist(productData?.id));
    } else {
      dispatch(addToWishlist(productData));
    }
  }
  return { isProductInWishlist, handleWishlist };
};

export default useWishlist;
