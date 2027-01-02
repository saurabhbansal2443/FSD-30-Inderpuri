import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addProductArrayById } from "../Store/ProductSlice";

const useGetPLP = (slug) => {
  const [productData, setProductData] = useState([]);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  async function getData() {
    try {
      setLoading(true);
      let apiData = await fetch(getApi(slug));
      let data = await apiData.json();
      setProductData(data.products);
      dispatch(addProductArrayById(data.products));
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(function () {
    getData();
  }, []);
  return { productData, loading };
};

export default useGetPLP;

function getApi(slug) {
  if (slug) {
    return `https://dummyjson.com/products/category/${slug}`;
  } else {
    return `https://dummyjson.com/products`;
  }
}
