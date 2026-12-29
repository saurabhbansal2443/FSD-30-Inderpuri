import React from "react";
import { Link } from "react-router-dom";

const EmptyState = ({ heading, subHeading }) => {
  return (
    <div className="flex min-h-[450px] flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white px-5 py-12 text-center shadow-sm ">
      <div className="mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-blue-50 ">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="h-14 w-14 text-blue-600 "
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 3h1.386c.51 0 .955.343 1.087.836L5.5 7.5m0 0h14.25l-1.5 8.25H7L5.5 7.5Z"
          />
          <circle cx="8.25" cy="20" r="1" />
          <circle cx="17.25" cy="20" r="1" />
        </svg>
      </div>

      <h2 className="text-2xl font-bold text-gray-900 ">{heading}</h2>

      <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500 ">
        {subHeading}
      </p>

      <Link
        to="/"
        className="mt-7 rounded-xl bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 hover:shadow-md"
      >
        Continue Shopping
      </Link>
    </div>
  );
};

export default EmptyState;
