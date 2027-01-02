import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addProductArrayById, addCategoryData } from "../Store/ProductSlice";

const useGetPLP = (slug) => {
  const categoriesData = useSelector((store) => store.product.categoryData);
  const [productData, setProductData] = useState(() => {
    return slug && categoriesData[slug] ? categoriesData[slug] : [];
  });
  const [loading, setLoading] = useState(() => {
    return slug && categoriesData[slug] ? false : true;
  });
  const dispatch = useDispatch();
  async function getData() {
    if (slug && categoriesData[slug]) return;
    try {
      console.log("catgory data called for ", slug);
      setLoading(true);
      let apiData = await fetch(getApi(slug));
      let data = await apiData.json();
      setProductData(data.products);
      if (slug) {
        dispatch(addCategoryData({ slug: slug, productsData: data.products }));
      }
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
