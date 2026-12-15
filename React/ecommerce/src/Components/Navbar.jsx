import React, { useContext } from "react";
import Wishlist from "../Icons/Wishlist";
import Cart from "../Icons/Cart";
import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import { ThemeContext } from "../ThemeContext/Theme";

const Navbar = () => {
  const { isLightTheme, toggleTheme } = useContext(ThemeContext);

  console.log(isLightTheme());

  return (
    <nav
      className={`sticky top-0 z-40 border-b  ${isLightTheme() ? "bg-white border-gray-100" : "bg-black border-gray-900"} shadow-sm`}
    >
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
          {/* {Theme Button} */}
          <label className="inline-flex items-center cursor-pointer">
            <input
              onClick={toggleTheme}
              type="checkbox"
              value=""
              className="sr-only peer"
            />
            <div className="relative w-9 h-5 bg-blue-300  peer-focus:ring-brand-soft dark:peer-focus:ring-brand-soft rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-buffer after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand"></div>
          </label>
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
