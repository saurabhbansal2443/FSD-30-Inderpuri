import React, { useEffect, useState } from "react";

const ChipsNavigation = () => {
  let [categoryData, setCategoryData] = useState([]);

  async function getData() {
    let apidata = await fetch(getApi());
    let data = await apidata.json();
    setCategoryData(data);
  }

  useEffect(function () {
    getData();
  }, []);

  return (
    <div>
      {categoryData.map(function (catgroyObj) {
        return <p>{catgroyObj.name}</p>;
      })}
    </div>
  );
};

function getApi() {
  return "https://dummyjson.com/products/categories";
}

export default ChipsNavigation;
