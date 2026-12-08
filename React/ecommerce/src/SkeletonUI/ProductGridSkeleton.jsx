import React from "react";

const ProductGridSkeleton = () => {
  return (
    <section className="min-h-screen bg-white px-10 py-10 ">
      <div className="mx-auto px-4">
        {/* Heading Skeleton */}
        <div className="mb-8">
          <div className="mb-3 h-3 w-40 animate-pulse rounded bg-gray-200"></div>
          <div className="mb-3 h-9 w-64 animate-pulse rounded-lg bg-gray-200"></div>
          <div className="h-4 w-80 max-w-full animate-pulse rounded bg-gray-200"></div>
        </div>

        {/* Grid Skeleton */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
            >
              {/* Image */}
              <div className="h-64 animate-pulse bg-gray-100"></div>

              {/* Details */}
              <div className="space-y-3 p-4">
                <div className="h-3 w-20 animate-pulse rounded bg-gray-200"></div>

                <div className="h-5 w-full animate-pulse rounded bg-gray-200"></div>

                <div className="h-5 w-3/4 animate-pulse rounded bg-gray-200"></div>

                <div className="h-7 w-24 animate-pulse rounded bg-gray-200"></div>

                <div className="h-3 w-20 animate-pulse rounded bg-gray-200"></div>

                <div className="h-10 w-full animate-pulse rounded-xl bg-gray-200"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGridSkeleton;
