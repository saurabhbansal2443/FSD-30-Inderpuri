import React, { useState, useEffect } from "react";
import Navbar from "../Components/Navbar";
import { useParams } from "react-router-dom";
import PdpSkeleton from "../SkeletonUI/PdpSkeleton";
import Cart from "../Icons/Cart";
import Wishlist from "../Icons/Wishlist";
import PdpReviews from "../Components/PdpReviews";
import useCart from "../Hooks/useCart";
import useWishlist from "../Hooks/useWishlist";

const Pdp = () => {
  const [productData, setProductData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mainImage, setMainImage] = useState(null);
  const { isProductInWishlist, handleWishlist } = useWishlist(productData);

  const { isProductInCart, handleCart } = useCart(productData);

  const { id } = useParams();

  async function getData() {
    try {
      setLoading(true);
      let apiData = await fetch(getApi(id));
      let data = await apiData.json();
      setProductData(data);
      setMainImage(data?.thumbnail);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(
    function () {
      getData();
    },
    [id],
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {loading ? (
        <PdpSkeleton />
      ) : (
        <section className="px-4 py-8 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-7xl">
            {/* Breadcrumb */}
            <div className="mb-8 flex items-center gap-2 text-sm text-gray-500">
              <span>Home</span>
              <span>/</span>
              <span className="capitalize">{productData?.category}</span>
              <span>/</span>
              <span className="truncate font-medium text-gray-900">
                {productData?.title}
              </span>
            </div>

            {/* Product Main Section */}
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
              {/* LEFT - Product Image */}
              <div className="space-y-4">
                <div className="relative flex h-[350px] items-center justify-center overflow-hidden rounded-2xl bg-white p-8 sm:h-[500px]">
                  <span className="absolute left-5 top-5 rounded-lg bg-red-500 px-3 py-1.5 text-sm font-bold text-white">
                    {Math.round(productData?.discountPercentage)}% OFF
                  </span>

                  <img
                    src={mainImage}
                    alt={productData?.title}
                    className="h-full w-full object-contain"
                  />
                </div>

                {/* Thumbnail Images */}
                <div className="grid grid-cols-4 gap-3">
                  {productData?.images?.slice(0, 4).map((image, index) => (
                    <div
                      onClick={() => {
                        setMainImage(image);
                      }}
                      key={index}
                      className="flex h-24 cursor-pointer items-center justify-center rounded-xl border border-gray-200 bg-white p-3 transition hover:border-indigo-500"
                    >
                      <img
                        src={image}
                        alt={`${productData?.title} ${index + 1}`}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT - Product Information */}
              <div className="flex flex-col">
                {/* Category */}
                <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-600">
                  {productData?.category}
                </p>

                {/* Title */}
                <h1 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
                  {productData?.title}
                </h1>

                {/* Brand */}
                <p className="mt-3 text-sm text-gray-500">
                  Brand:{" "}
                  <span className="font-semibold text-gray-800">
                    {productData?.brand || "Generic"}
                  </span>
                </p>

                {/* Rating */}
                <div className="mt-5 flex flex-wrap items-center gap-3 border-b border-gray-200 pb-5">
                  <div className="flex items-center gap-1 rounded-lg bg-green-50 px-3 py-1.5">
                    <span className="text-yellow-500">★</span>
                    <span className="text-sm font-bold text-green-700">
                      {productData?.rating}
                    </span>
                  </div>

                  <span className="text-sm text-gray-500">
                    {productData?.reviews?.length || 0} Customer Reviews
                  </span>
                </div>

                {/* Price */}
                <div className="mt-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-3xl font-bold text-gray-900">
                      ${productData?.price}
                    </span>

                    <span className="text-lg text-gray-400 line-through">
                      $
                      {(
                        productData?.price /
                        (1 - productData?.discountPercentage / 100)
                      ).toFixed(2)}
                    </span>

                    <span className="rounded-md bg-red-50 px-2.5 py-1 text-sm font-semibold text-red-600">
                      Save {Math.round(productData?.discountPercentage)}%
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-gray-400">
                    Inclusive of applicable taxes
                  </p>
                </div>

                {/* Description */}
                <div className="mt-7">
                  <h3 className="mb-2 text-lg font-semibold text-gray-900">
                    Product Description
                  </h3>

                  <p className="text-sm leading-7 text-gray-600">
                    {productData?.description}
                  </p>
                </div>

                {/* Stock Status */}
                <div className="mt-6 flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500"></span>

                  <span className="text-sm font-semibold text-green-600">
                    {productData?.availabilityStatus || "In Stock"}
                  </span>
                </div>

                {/* Quantity - UI Only */}
                <div className="mt-7">
                  <p className="mb-3 text-sm font-semibold text-gray-900">
                    Quantity
                  </p>

                  <div className="flex h-11 w-32 items-center justify-between rounded-lg border border-gray-300 bg-white px-3">
                    <button className="text-xl text-gray-500">−</button>
                    <span className="text-sm font-semibold text-gray-900">
                      1
                    </span>
                    <button className="text-xl text-gray-500">+</button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    onClick={handleCart}
                    className="flex items-center justify-center gap-2 rounded-xl bg-gray-900 px-5 py-4 text-sm font-semibold text-white transition hover:bg-indigo-600"
                  >
                    <Cart />
                    {isProductInCart ? "Remove from Cart" : "Add to Cart"}
                  </button>

                  <button
                    onClick={(event) => {
                      event.stopPropagation();
                      handleWishlist();
                    }}
                    className={`flex items-center justify-center gap-2 rounded-xl ${isProductInWishlist ? "bg-red-500" : "bg-black"} px-5 py-4 text-sm font-semibold text-white transition `}
                  >
                    <Wishlist fill={isProductInWishlist ? "black" : "red"} />
                    {isProductInWishlist
                      ? "Remove from Wishlist"
                      : "Add to Wishlist"}
                  </button>
                </div>

                {/* Extra Information */}
                <div className="mt-8 grid grid-cols-1 gap-4 border-t border-gray-200 pt-6 sm:grid-cols-2">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🚚</span>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        Free Delivery
                      </p>
                      <p className="text-xs text-gray-500">
                        Fast and secure delivery
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-2xl">↩️</span>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        Easy Returns
                      </p>
                      <p className="text-xs text-gray-500">
                        Hassle-free returns
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Product Information */}
            <div className="mt-14 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
              <h2 className="mb-6 text-2xl font-bold text-gray-900">
                Product Information
              </h2>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <p className="text-sm text-gray-400">Brand</p>
                  <p className="mt-1 font-semibold text-gray-900">
                    {productData?.brand || "Generic"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-400">Category</p>
                  <p className="mt-1 font-semibold capitalize text-gray-900">
                    {productData?.category}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-400">SKU</p>
                  <p className="mt-1 font-semibold text-gray-900">
                    {productData?.sku}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-400">Availability</p>
                  <p className="mt-1 font-semibold text-gray-900">
                    {productData?.availabilityStatus}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-400">Weight</p>
                  <p className="mt-1 font-semibold text-gray-900">
                    {productData?.weight} kg
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-400">Warranty</p>
                  <p className="mt-1 font-semibold text-gray-900">
                    {productData?.warrantyInformation}
                  </p>
                </div>
              </div>
            </div>
            <PdpReviews data={productData.reviews} />
          </div>
        </section>
      )}
    </div>
  );
};

function getApi(id) {
  return `https://dummyjson.com/products/${id}`;
}

export default Pdp;
