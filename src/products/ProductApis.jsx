import React, { useEffect, useState } from "react";
import SingleProduct from "./SingleProduct";

const ProductApis = () => {
  let [products, setProducts] = useState([]);
  let api = "https://dummyjson.com/products";

  const getProducts = async () => {
    let response = await fetch(api);
    let data = await response.json();
    setProducts(data.products);
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <>
      <div className="container mx-auto grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-3">
        {products?.map((item, index) => {
          return <SingleProduct {...item} key={index} />;
        })}
      </div>
    </>
  );
};

export default ProductApis;
