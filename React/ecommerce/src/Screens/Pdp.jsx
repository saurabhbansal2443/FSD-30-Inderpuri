import React, { useState, useEffect } from "react";
import Navbar from "../Components/Navbar";
import { useParams } from "react-router-dom";

const Pdp = () => {
  const [productData, setProductData] = useState(null);
  const { id } = useParams();

  async function getData() {
    let apiData = await fetch(getApi(id));
    let data = await apiData.json();
    setProductData(data);
  }

  useEffect(function () {
    getData();
  }, []);

  return (
    <div>
      <Navbar />
      <p>{productData?.title}</p>
    </div>
  );
};

function getApi(id) {
  return `https://dummyjson.com/products/${id}`;
}

export default Pdp;
