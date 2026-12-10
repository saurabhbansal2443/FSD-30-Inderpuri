import React from "react";
import Wishlist from "../Icons/Wishlist";
import Cart from "../Icons/Cart";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="bg-blue-500 flex items-center justify-between px-10 py-4">
      <Link to="/" className="text-3xl text-white font-extrabold">
        Shopsy
      </Link>
      <div className="flex items-center text-white  ">
        <Link
          to="/wishlist"
          className="flex items-center text-white  px-4 font-bold text-lg"
        >
          <Wishlist /> <p className="px-1">Wishlist</p>
        </Link>
        <Link
          to="/cart"
          className="flex items-center text-white  px-4 font-bold text-lg"
        >
          <Cart /> <p className="px-1">Cart</p>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
