import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addProductById } from "../Store/ProductSlice";

const useGetProduct = (id) => {
  const allProductData = useSelector((store) => store.product.products);
  const [productData, setProductData] = useState(() => {
    return allProductData[id] ? allProductData[id] : null;
  });
  const [loading, setLoading] = useState(() => {
    return allProductData[id] ? false : true;
  });
  const dispatch = useDispatch();

  async function getData() {
    if (id && productData?.id == id) return;
    try {
      console.log("api called for ", id);
      setLoading(true);
      let apiData = await fetch(getApi(id));
      let data = await apiData.json();
      setProductData(data);
      dispatch(addProductById(data));
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(
    function () {
      getData();
    },
    [id],
  );

  return { productData, loading };
};

export default useGetProduct;

function getApi(id) {
  return `https://dummyjson.com/products/${id}`;
}
