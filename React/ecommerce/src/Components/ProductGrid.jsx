import React, { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import ProductGridSkeleton from "../SkeletonUI/ProductGridSkeleton";

const ProductGrid = ({ slug }) => {
  const [productData, setProductData] = useState([]);
  const [loading, setLoading] = useState(true);

  async function getData() {
    try {
      setLoading(true);
      let apiData = await fetch(getApi(slug));
      let data = await apiData.json();
      setProductData(data.products);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(function () {
    getData();
  }, []);

  if (loading) {
    return <ProductGridSkeleton />;
  }

  return (
    <section className="min-h-screen bg-white px-10 py-10 ">
      <div className="mx-auto px-4">
        {/* Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[3px] text-indigo-600">
              Discover Something New
            </p>

            {!slug && (
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Explore Products
              </h2>
            )}

            <p className="mt-2 text-sm text-gray-500">
              Find your favorite products at the best prices.
            </p>
          </div>

          <div className="text-sm font-medium text-gray-500">
            Showing <span className="text-gray-900">{productData.length}</span>{" "}
            products
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {productData.map(function (productObj) {
            return <ProductCard key={productObj.id} data={productObj} />;
          })}
        </div>
      </div>
    </section>
  );
};

function getApi(slug) {
  if (slug) {
    return `https://dummyjson.com/products/category/${slug}`;
  } else {
    return `https://dummyjson.com/products`;
  }
}

export default ProductGrid;
