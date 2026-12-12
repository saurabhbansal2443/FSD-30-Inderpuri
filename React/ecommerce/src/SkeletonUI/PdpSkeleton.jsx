
import React from "react";

const PdpSkeleton = () => {
  return (
    <section className="px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Breadcrumb Skeleton */}
        <div className="mb-8 flex gap-3">
          <div className="h-4 w-14 animate-pulse rounded bg-gray-200"></div>
          <div className="h-4 w-4 animate-pulse rounded bg-gray-200"></div>
          <div className="h-4 w-24 animate-pulse rounded bg-gray-200"></div>
          <div className="h-4 w-32 animate-pulse rounded bg-gray-200"></div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">

          {/* Image Skeleton */}
          <div className="space-y-4">

            <div className="h-[350px] animate-pulse rounded-2xl bg-gray-200 sm:h-[500px]"></div>

            <div className="grid grid-cols-4 gap-3">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="h-24 animate-pulse rounded-xl bg-gray-200"
                ></div>
              ))}
            </div>

          </div>

          {/* Details Skeleton */}
          <div className="space-y-5">

            <div className="h-4 w-24 animate-pulse rounded bg-gray-200"></div>

            <div className="h-10 w-3/4 animate-pulse rounded bg-gray-200"></div>

            <div className="h-4 w-40 animate-pulse rounded bg-gray-200"></div>

            <div className="h-10 w-full animate-pulse rounded bg-gray-200"></div>

            <div className="h-9 w-40 animate-pulse rounded bg-gray-200"></div>

            <div className="space-y-3">
              <div className="h-5 w-40 animate-pulse rounded bg-gray-200"></div>
              <div className="h-4 w-full animate-pulse rounded bg-gray-200"></div>
              <div className="h-4 w-full animate-pulse rounded bg-gray-200"></div>
              <div className="h-4 w-2/3 animate-pulse rounded bg-gray-200"></div>
            </div>

            <div className="h-5 w-28 animate-pulse rounded bg-gray-200"></div>

            <div className="h-11 w-32 animate-pulse rounded-lg bg-gray-200"></div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="h-14 animate-pulse rounded-xl bg-gray-200"></div>
              <div className="h-14 animate-pulse rounded-xl bg-gray-200"></div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-gray-200 pt-6">
              <div className="h-12 animate-pulse rounded bg-gray-200"></div>
              <div className="h-12 animate-pulse rounded bg-gray-200"></div>
            </div>

          </div>
        </div>

        {/* Product Information Skeleton */}
        <div className="mt-14 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">

          <div className="mb-8 h-8 w-56 animate-pulse rounded bg-gray-200"></div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="space-y-2">
                <div className="h-3 w-20 animate-pulse rounded bg-gray-200"></div>
                <div className="h-5 w-36 animate-pulse rounded bg-gray-200"></div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default PdpSkeleton;
