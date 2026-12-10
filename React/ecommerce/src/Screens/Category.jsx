import React from "react";
import Navbar from "../Components/Navbar";
import { useParams } from "react-router-dom";
import ProductGrid from "../Components/ProductGrid";

const Category = () => {
  const { slug } = useParams();


  return (
    <div>
      <Navbar />
      <ProductGrid slug={slug} />
    </div>
  );
};

export default Category;
