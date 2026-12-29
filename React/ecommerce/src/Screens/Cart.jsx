
import React from "react";
import Navbar from "../Components/Navbar";
import { useSelector } from "react-redux";
import CartItem from "../Components/CartItem";
import { Link } from "react-router-dom";

const Cart = () => {
  const cartData = useSelector((store) => store.product.cart);
  const cartArray = Object.values(cartData);

  // Calculate subtotal
  const subtotal = cartArray.reduce((total, cartObj) => {
    return total + cartObj.data.price * cartObj.quantity;
  }, 0);

  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-gray-50 transition-colors duration-200 dark:bg-gray-950">
      <Navbar />

      <main className="mx-auto max-w-7xl px-5 py-10 md:px-8">

        {/* Page Heading */}
        <div className="mb-10">
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Shopping Cart
          </h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            {cartArray.length} {cartArray.length === 1 ? "item" : "items"} in your cart
          </p>
        </div>

        {cartArray.length === 0 ? (

          /* Empty Cart */
          <div className="flex min-h-[450px] flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white px-5 py-12 text-center shadow-sm dark:border-gray-800 dark:bg-gray-900">

            <div className="mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-blue-50 dark:bg-blue-950">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="h-14 w-14 text-blue-600 dark:text-blue-400"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 3h1.386c.51 0 .955.343 1.087.836L5.5 7.5m0 0h14.25l-1.5 8.25H7L5.5 7.5Z"
                />
                <circle cx="8.25" cy="20" r="1" />
                <circle cx="17.25" cy="20" r="1" />
              </svg>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Your cart is empty!
            </h2>

            <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500 dark:text-gray-400">
              Looks like you haven't added anything to your cart yet.
              Explore our collection and find something you'll love.
            </p>

            <Link
              to="/"
              className="mt-7 rounded-xl bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 hover:shadow-md"
            >
              Continue Shopping
            </Link>

          </div>

        ) : (

          /* Cart Layout */
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

            {/* Cart Products */}
            <div className="space-y-5 lg:col-span-2">

              {cartArray.map(function (cartObj) {
                return (
                  <CartItem
                    key={cartObj.data.id}
                    cartData={cartObj}
                  />
                );
              })}

            </div>

            {/* Payment Summary */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 lg:sticky lg:top-28">

              <h2 className="mb-6 text-xl font-bold text-gray-900 dark:text-white">
                Order Summary
              </h2>

              <div className="space-y-5">

                {/* Subtotal */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    Subtotal
                  </span>

                  <span className="font-semibold text-gray-900 dark:text-white">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>

                {/* Shipping */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    Shipping
                  </span>

                  <span className="font-semibold text-green-600">
                    Free
                  </span>
                </div>

                {/* Divider */}
                <div className="border-t border-dashed border-gray-200 dark:border-gray-700" />

                {/* Total */}
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-900 dark:text-white">
                    Total Payment
                  </span>

                  <span className="text-2xl font-extrabold text-blue-600 dark:text-blue-400">
                    ${total.toFixed(2)}
                  </span>
                </div>

              </div>

              {/* Checkout */}
              <button
                className="mt-8 w-full rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-blue-700 hover:shadow-md"
              >
                Proceed to Checkout
              </button>

              <Link
                to="/"
                className="mt-5 block text-center text-sm font-semibold text-gray-500 transition-colors hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
              >
                Continue Shopping
              </Link>

              {/* Secure Payment */}
              <div className="mt-6 flex items-center justify-center gap-2 border-t border-gray-100 pt-5 text-xs text-gray-400 dark:border-gray-800">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="h-4 w-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16.5 10.5V6.75a4.5 4.5 0 0 0-9 0v3.75m-.75 0h10.5A1.5 1.5 0 0 1 18.75 12v7.5A1.5 1.5 0 0 1 17.25 21H6.75a1.5 1.5 0 0 1-1.5-1.5V12a1.5 1.5 0 0 1 1.5-1.5Z"
                  />
                </svg>

                Secure checkout experience
              </div>

            </div>

          </div>
        )}

      </main>
    </div>
  );
};

export default Cart;
