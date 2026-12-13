
import React, { useState } from "react";
import ChevronUp from "../Icons/ChevronUp";
import ChevronDown from "../Icons/ChevronDown";

const PdpReviews = ({ data }) => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="w-full my-10">

      {/* Heading */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">
          Customer Reviews
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          What customers are saying about this product.
        </p>
      </div>

      {/* Reviews */}
      <div className="space-y-3">

        {data.map(function (reviewObj, idx) {
          let isReviewOpen = openIndex == idx;

          return (
            <div
              key={idx}
              className={`overflow-hidden rounded-xl border transition-all duration-200 ${
                isReviewOpen
                  ? "border-indigo-200 bg-indigo-50/30"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
            >

              {/* Review Header */}
              <div
                onClick={() => {
                  setOpenIndex(isReviewOpen ? null : idx);
                }}
                className="flex cursor-pointer items-center justify-between gap-4 p-4 sm:p-5"
              >

                <div className="flex min-w-0 items-center gap-3">

                  {/* Avatar */}
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold uppercase text-indigo-600">
                    {reviewObj.reviewerName?.charAt(0)}
                  </div>

                  {/* User Details */}
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-gray-900">
                      {reviewObj.reviewerName}
                    </h3>

                    <div className="mt-1 flex flex-wrap items-center gap-2">

                      {/* Rating */}
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, index) => (
                          <span
                            key={index}
                            className={`text-sm ${
                              index < reviewObj.rating
                                ? "text-yellow-400"
                                : "text-gray-300"
                            }`}
                          >
                            ★
                          </span>
                        ))}
                      </div>

                      <span className="text-xs text-gray-400">
                        {new Date(reviewObj.date).toLocaleDateString(
                          "en-US",
                          {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          }
                        )}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Accordion Icon */}
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition-colors hover:bg-indigo-100 hover:text-indigo-600">
                  {isReviewOpen ? <ChevronUp /> : <ChevronDown />}
                </div>

              </div>

              {/* Review Content */}
              {isReviewOpen && (
                <div className="border-t border-indigo-100 px-5 py-4 sm:pl-[76px]">
                  <p className="text-sm leading-7 text-gray-600">
                    {reviewObj.comment}
                  </p>

                  <p className="mt-3 text-xs font-medium text-gray-400">
                    Verified customer review
                  </p>
                </div>
              )}

            </div>
          );
        })}

      </div>
    </div>
  );
};

export default PdpReviews;
