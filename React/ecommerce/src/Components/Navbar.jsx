import React, { useContext } from "react";
import Wishlist from "../Icons/Wishlist";
import Cart from "../Icons/Cart";
import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import { ThemeContext } from "../ThemeContext/Theme";

const Navbar = () => {
  const data = useContext(ThemeContext);
  console.log(data);
  return (
    <nav className="sticky top-0 z-40 border-b border-gray-100 bg-white shadow-sm">
      <div className=" flex  items-center justify-between gap-5 px-4 py-4 ">
        {/* Logo */}
        <Link
          to="/"
          className="shrink-0 text-3xl font-extrabold tracking-tight text-indigo-600"
        >
          Shopsy
        </Link>

        {/* Search Bar */}
        <div className="hidden flex-1 justify-center md:flex">
          <SearchBar />
        </div>

        {/* Navigation Links */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="group flex items-center gap-2 rounded-xl px-3 py-2 text-gray-600 transition hover:bg-indigo-50 hover:text-indigo-600"
          >
            <div className="transition-transform group-hover:scale-110">
              <Wishlist />
            </div>

            <span className="hidden text-sm font-semibold lg:block">
              Wishlist
            </span>
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="group flex items-center gap-2 rounded-xl bg-indigo-600 px-3 py-2.5 text-white transition hover:bg-indigo-700"
          >
            <div className="transition-transform group-hover:scale-110">
              <Cart />
            </div>

            <span className="hidden text-sm font-semibold lg:block">Cart</span>
          </Link>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="px-4 pb-4 md:hidden">
        <SearchBar />
      </div>
    </nav>
  );
};

export default Navbar;
