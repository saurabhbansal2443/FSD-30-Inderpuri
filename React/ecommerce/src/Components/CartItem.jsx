
import React from "react";
import useCart from "../Hooks/useCart";

const CartItem = ({ cartData }) => {
  let { data, quantity } = cartData;

  let { handleCart, incQuantity, decQuantity } = useCart(data);

  let { title, price, thumbnail, category, brand } = data;

  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-200 hover:shadow-md dark:border-gray-800 dark:bg-gray-900 sm:flex-row sm:items-center">

      {/* Product Image */}
      <div className="flex h-36 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-50 dark:bg-gray-800 sm:w-40">
        <img
          src={thumbnail}
          alt={title}
          className="h-full w-full object-contain p-3"
        />
      </div>

      {/* Product Information */}
      <div className="flex flex-1 flex-col justify-between gap-5 sm:flex-row sm:items-center">

        <div className="min-w-0">

          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            {brand || category}
          </p>

          <h2 className="text-lg font-bold text-gray-900 dark:text-white">
            {title}
          </h2>

          <p className="mt-2 text-base font-semibold text-gray-700 dark:text-gray-300">
            ${price}
          </p>

          <p className="mt-1 text-xs text-gray-400">
            In stock
          </p>

        </div>

        {/* Quantity and Remove */}
        <div className="flex flex-wrap items-center gap-4">

          {/* Quantity Selector */}
          <div className="flex items-center gap-4 rounded-xl border border-gray-200 px-3 py-2 dark:border-gray-700">

            <button
              onClick={incQuantity}
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-gray-100 text-lg font-bold text-gray-700 transition-colors hover:bg-blue-100 hover:text-blue-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-blue-950 dark:hover:text-blue-400"
            >
              +
            </button>

            <span className="min-w-5 text-center text-sm font-bold text-gray-900 dark:text-white">
              {quantity}
            </span>

            <button
              onClick={decQuantity}
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-gray-100 text-lg font-bold text-gray-700 transition-colors hover:bg-blue-100 hover:text-blue-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-blue-950 dark:hover:text-blue-400"
            >
              -
            </button>

          </div>

          {/* Remove Button */}
          <button
            onClick={handleCart}
            className="rounded-lg border border-red-100 px-4 py-2 text-sm font-semibold text-red-500 transition-colors hover:bg-red-50 hover:text-red-600 dark:border-red-900/50 dark:hover:bg-red-950"
          >
            Remove
          </button>

        </div>

      </div>
    </div>
  );
};

export default CartItem;
