import React, { useState } from "react";
import useCart from "../Hooks/useCart";
import useWishlist from "../Hooks/useWishlist";
import Close from "../Icons/Close";
import Wishlist from "../Icons/Wishlist";
import Delete from "../Icons/Delete";

const CartItem = ({ cartData }) => {
  let [showModal, setShowModal] = useState(false);

  let { data, quantity } = cartData;
  let { handleCart, incQuantity, decQuantity } = useCart(data);
  let { handleWishlist } = useWishlist(data);

  let { title, price, thumbnail, category, brand } = data;

  return (
    <>
      <div className="flex flex-col gap-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-200 hover:border-blue-100 hover:shadow-md sm:flex-row sm:items-center">
        {/* Product Image */}
        <div className="flex h-36 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-50 sm:w-40">
          <img
            src={thumbnail}
            alt={title}
            className="h-full w-full object-contain p-3 transition-transform duration-300 hover:scale-105"
          />
        </div>

        {/* Product Information */}
        <div className="flex flex-1 flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
              {brand || category}
            </p>

            <h2 className="text-lg font-bold leading-snug text-gray-900">
              {title}
            </h2>

            <p className="mt-2 text-lg font-bold text-gray-800">${price}</p>

            <div className="mt-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-500"></span>
              <p className="text-xs font-medium text-green-600">In stock</p>
            </div>
          </div>

          {/* Quantity and Remove */}
          <div className="flex flex-wrap items-center gap-4">
            {/* Quantity Selector */}
            <div className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white px-3 py-2">
              <button
                onClick={incQuantity}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-lg font-bold text-gray-700 transition-all hover:bg-blue-600 hover:text-white"
              >
                +
              </button>

              <span className="min-w-5 text-center text-sm font-bold text-gray-900">
                {quantity}
              </span>

              <button
                onClick={decQuantity}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-lg font-bold text-gray-700 transition-all hover:bg-blue-600 hover:text-white"
              >
                -
              </button>
            </div>

            {/* Remove Button */}
            <button
              onClick={() => {
                setShowModal(true);
              }}
              className="rounded-xl border border-red-100 px-4 py-2.5 text-sm font-semibold text-red-500 transition-all hover:border-red-200 hover:bg-red-50 hover:text-red-600"
            >
              Remove
            </button>
          </div>
        </div>
      </div>

      {/* Remove Confirmation Modal */}
      {showModal && (
        <div
          style={{ backgroundColor: "rgba(15, 23, 42, 0.45)" }}
          className="fixed inset-0 z-50 flex items-center justify-center p-0 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Remove Item</h2>

                <p className="mt-1 text-xs text-gray-500">
                  Manage your shopping cart
                </p>
              </div>

              <button
                onClick={() => {
                  setShowModal(false);
                }}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-all hover:bg-gray-200 hover:text-gray-900"
              >
                <Close />
              </button>
            </div>

            {/* Modal Body */}
            <div className="px-6 py-7">
              {/* Confirmation Message */}
              <div className="mt-6 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
                  <Delete fill={"red"} />
                </div>

                <h3 className="text-xl font-bold text-gray-900">
                  Are you sure?
                </h3>

                <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-gray-500">
                  Would you like to remove this product from your cart or save
                  it to your wishlist for later?
                </p>
              </div>
            </div>

            {/* Modal Footer / Actions */}
            <div className="flex flex-col gap-3 border-t border-gray-100 bg-gray-50 px-6 py-5">
              {/* Remove from Cart */}
              <button
                onClick={handleCart}
                className="w-full rounded-xl border border-red-200 bg-white px-4 py-3 text-sm font-semibold text-red-600 transition-all hover:bg-red-50"
              >
                Remove from Cart
              </button>

              {/* Move to Wishlist */}
              <button
                onClick={() => {
                  handleCart();
                  handleWishlist();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 hover:shadow-md"
              >
                <Wishlist fill={"white"} />
                Move to Wishlist
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CartItem;
