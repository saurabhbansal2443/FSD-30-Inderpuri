
import React from "react";

const ChipsNavigationSkeleton = () => {
  return (
    <div className="w-full bg-white py-4">
      <div className="flex gap-3 overflow-hidden px-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="h-10 w-28 shrink-0 animate-pulse rounded-full bg-gray-200"
          ></div>
        ))}
      </div>
    </div>
  );
};

export default ChipsNavigationSkeleton;
