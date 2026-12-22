import React, { useState, useEffect, useRef } from "react";
import Search from "../Icons/Search";
import { Link } from "react-router-dom";
import Close from "../Icons/Close";

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [data, setData] = useState([]);

  const timerId = useRef(null);

  function handleInputChange(event) {
    setQuery(event.target.value);
  }

  async function getData() {
    if (query.trim().length == 0) return;

    let apiData = await fetch(getApi(query));
    let data = await apiData.json();
    let products = data.products;

    setData(products.slice(0, 5));
  }

  useEffect(
    function () {
      if (timerId.current) {
        clearTimeout(timerId.current);
      }

      timerId.current = setTimeout(getData, 300);
    },
    [query],
  );

  return (
    <div className="relative w-full max-w-xl">
      {/* Search Box */}
      <div className="flex h-12 items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 shadow-sm transition-all duration-200 focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-100">
        {/* Search Icon */}
        <Search />

        {/* Input */}
        <input
          type="text"
          value={query}
          placeholder="Search for products..."
          onChange={handleInputChange}
          className="h-full min-w-0 flex-1 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
        />
        {query.trim().length !== 0 && (
          <div
            onClick={() => {
              setQuery("");
            }}
          >
            <Close />
          </div>
        )}
      </div>

      {/* Suggestions Dropdown */}
      {data.length > 0 && query.trim().length > 0 && (
        <div className="absolute left-0 top-full z-50 mt-2 w-full overflow-hidden rounded-xl border border-gray-100 bg-white p-2 shadow-xl">
          <div className="flex items-center justify-between px-3 py-2">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
              Suggestions
            </p>

            <span className="text-xs text-gray-400">{data.length} Results</span>
          </div>

          {/* Suggestion List */}
          <div className="space-y-1">
            {data.map(function (productData) {
              const { title, thumbnail, id, price } = productData;

              return (
                <Link
                  onClick={() => {
                    setQuery("");
                  }}
                  to={`/product/${id}`}
                  key={id}
                  className="group flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 transition-colors duration-200 hover:bg-indigo-50"
                >
                  {/* Product Image */}
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gray-100">
                    <img
                      src={thumbnail}
                      alt={title}
                      className="h-full w-full object-contain mix-blend-multiply"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-gray-800 transition-colors group-hover:text-indigo-600">
                      {title}
                    </p>

                    <p className="mt-1 text-xs text-gray-400">View product</p>
                  </div>

                  {/* Price */}
                  <p className="text-sm font-bold text-gray-900">${price}</p>

                  {/* Arrow */}
                  <span className="text-lg text-gray-300 transition-all group-hover:translate-x-1 group-hover:text-indigo-600">
                    →
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Footer */}
          <div className="mt-2 border-t border-gray-100 px-3 py-3">
            <p className="text-center text-xs text-gray-400">
              Search results powered by Shopsy
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

function getApi(query) {
  return `https://dummyjson.com/products/search?q=${query}`;
}

export default SearchBar;
