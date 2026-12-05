import React, { useState, useEffect } from "react";
import ProductCard from "./ProductCard";

const ProductGrid = () => {
  const [productData, setProductData] = useState([]);
  const [loading, setLoading] = useState(true);

  async function getData() {
    try {
      setLoading(true);
      let apiData = await fetch(getApi());
      let data = await apiData.json();
      setProductData(data.products);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(function () {
    getData();
  }, []);

  if (loading) {
    return <p> ...loading</p>;
  }

  return (
    <div>
      {productData.map(function (productObj) {
        return <ProductCard data={productObj} />;
      })}
    </div>
  );
};

function getApi() {
  return `https://dummyjson.com/products`;
}

export default ProductGrid;
