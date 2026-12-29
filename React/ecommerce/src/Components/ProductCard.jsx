import React from "react";
import Wishlist from "../Icons/Wishlist";
import Cart from "../Icons/Cart";
import useCart from "../Hooks/useCart";
import { useNavigate } from "react-router-dom";
import useWishlist from "../Hooks/useWishlist";
import Close from "../Icons/Close";

const ProductCard = ({ data, screen }) => {
  const navigate = useNavigate();
  const { isProductInCart, handleCart } = useCart(data);
  const { isProductInWishlist, handleWishlist } = useWishlist(data);
  return (
    <div
      onClick={() => {
        navigate(`/product/${data.id}`);
      }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-xl"
    >
      {/* Image Container */}
      <div className="relative flex h-64 items-center justify-center overflow-hidden bg-gray-50 p-5">
        {/* Discount Badge */}
        <span className="absolute left-3 top-3 z-10 rounded-md bg-red-500 px-2.5 py-1 text-xs font-bold text-white">
          {Math.round(data.discountPercentage)}% OFF
        </span>

        {/* Wishlist Button */}
        <button
          onClick={(event) => {
            event.stopPropagation();
            handleWishlist();
          }}
          type="button"
          aria-label="Add to wishlist"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-600 shadow-sm transition-all duration-200 hover:bg-red-50 hover:text-red-500"
        >
          {screen == "wishlist" ? (
            <Close />
          ) : (
            <Wishlist fill={isProductInWishlist ? "red" : "black"} />
          )}
        </button>

        {/* Product Image */}
        <img
          src={data.thumbnail}
          alt={data.title}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Product Information */}
      <div className="flex flex-1 flex-col p-4">
        {/* Category */}
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-indigo-600">
          {data.category}
        </p>

        {/* Title */}
        <h3 className="line-clamp-2 min-h-12 text-base font-semibold leading-6 text-gray-900">
          {data.title}
        </h3>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-md bg-green-50 px-2 py-1">
            <span className="text-sm text-yellow-500">★</span>
            <span className="text-xs font-bold text-green-700">
              {data.rating}
            </span>
          </div>

          <span className="text-xs text-gray-400">
            ({data.reviews?.length || 0} reviews)
          </span>
        </div>

        {/* Price */}
        <div className="mt-4 flex items-center gap-2">
          <span className="text-xl font-bold text-gray-900">${data.price}</span>

          <span className="text-sm text-gray-400 line-through">
            ${(data.price / (1 - data.discountPercentage / 100)).toFixed(2)}
          </span>
        </div>

        {/* Stock */}
        <p className="mt-2 text-xs font-medium text-green-600">
          {data.availabilityStatus || "In Stock"}
        </p>

        {/* Add to Cart Button */}
        <button
          onClick={(event) => {
            event.stopPropagation();
            if (screen == "wishlist" && !isProductInCart) {
              handleWishlist();
            }
            handleCart();
          }}
          type="button"
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 px-4 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-indigo-600 active:scale-[0.98]"
        >
          <Cart />
          {isProductInCart
            ? "Remove from Cart"
            : screen == "wishlist"
              ? "Move to Cart"
              : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
