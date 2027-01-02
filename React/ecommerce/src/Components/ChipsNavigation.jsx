import React from "react";
import ChipsNavigationSkeleton from "../SkeletonUI/ChipsNavigationSkeleton";
import { Link } from "react-router-dom";
import useGetChipsData from "../Hooks/useGetChipsData";

const ChipsNavigation = () => {
  const { categoryData, loading } = useGetChipsData();

  if (loading) {
    return <ChipsNavigationSkeleton />;
  }

  return (
    <div className="w-full bg-white py-4 ">
      <div className="flex gap-3 overflow-x-auto px-4 whitespace-nowrap hide-scrollbar">
        {categoryData.map(function (catgroyObj) {
          return (
            <Link
              key={catgroyObj.slug}
              to={`/category/${catgroyObj.slug}`}
              className="shrink-0  cursor-pointer rounded-full border border-gray-200 bg-gray-50 px-5 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-900 hover:text-white"
            >
              {catgroyObj.name}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default ChipsNavigation;
