import React from "react";
import Navbar from "../Components/Navbar";
import { useSelector } from "react-redux";
import ProductCard from "../Components/ProductCard";
import EmptyState from "../Components/EmptyState";

const Wishlist = () => {
  const wishlistData = useSelector((store) => store.product.wishlist);
  const wishlistArray = Object.values(wishlistData);
  return (
    <div>
      <Navbar />
      <div>
        {wishlistArray.length == 0 ? (
          <EmptyState
            heading={"Your wishlist is empty!"}
            subHeading={
              "Looks like you haven't added anything to your wishlist yet. Explore our collection and find something you'll love."
            }
          />
        ) : (
          <div className="px-10 py-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {wishlistArray.map(function (productObj) {
              return (
                <ProductCard
                  key={productObj.id}
                  screen={"wishlist"}
                  data={productObj}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
