import React, { useState } from "react";
function PdpCarousel({ productData }) {
  const [mainImage, setMainImage] = useState(productData?.thumbnail);
  return (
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
  );
}

export default PdpCarousel;
