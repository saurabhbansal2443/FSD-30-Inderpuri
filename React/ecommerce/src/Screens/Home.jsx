import React from "react";
import Carousel from "../Components/Carousel";
import ChipsNavigation from "../Components/ChipsNavigation";
import ProductGrid from "../Components/ProductGrid";

const Home = () => {
  return (
    <div>
      <Carousel />
      <ChipsNavigation />
      <ProductGrid />
    </div>
  );
};

export default Home;
