import React, { useEffect, useState } from "react";

const useGetChipsData = () => {
  const [categoryData, setCategoryData] = useState([]);
  const [loading, setLoading] = useState(true);

  async function getData() {
    try {
      setLoading(true);
      let apidata = await fetch(getApi());
      let data = await apidata.json();
      setCategoryData(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(function () {
    getData();
  }, []);

  return { categoryData, loading };
};

export default useGetChipsData;

function getApi() {
  return "https://dummyjson.com/products/categories";
}
