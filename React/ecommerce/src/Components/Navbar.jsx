import React from "react";
import Wishlist from "../Icons/Wishlist";
import Cart from "../Icons/Cart";

const Navbar = () => {
  return (
    <div className="bg-blue-500 flex items-center justify-between px-10 py-4">
      <p className="text-3xl text-white font-extrabold">Shopsy</p>
      <div className="flex items-center text-white  ">
        <div className="flex items-center text-white  px-4 font-bold text-lg">
          <Wishlist /> <p className="px-1">Wishlist</p>
        </div>
        <div className="flex items-center text-white  px-4 font-bold text-lg">
          <Cart /> <p className="px-1">Cart</p>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
