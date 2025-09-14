import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import LotieAnimation from "../components/LotieAnimation";
import Breadcrums from "../components/Breadcrums";
import { IoCartOutline } from "react-icons/io5";
import { DataContext } from "../ContextApi/ContextApi";

const SingleProduct = () => {

  const {addToCart} = useContext(DataContext);

  const [singleProduct, setSingleProduct] = useState("");

  const params = useParams();

  const getSingleProduct = async () => {
    try {
      const res = await axios.get(
        `https://dummyjson.com/products/${params.id}`
      );
      // console.log(res);
      const product = res.data;
      setSingleProduct(product);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getSingleProduct();
  }, []);

  const originalPrice = Math.round(
    singleProduct.price +
      (singleProduct.price * singleProduct.discountPercentage) / 100
  );

  return (
    <>
      {singleProduct ? (
        <div className="px-4 pb-4 md:px-0">
          <Breadcrums title={singleProduct.title} />
          <div className="max-w-6xl mx-auto md:p-6 grid md:grid-cols-2 grid-rows-2 gap-10">
            {/* Product Image */}
            <div className="w-full">
              <img
                src={singleProduct.images}
                alt={singleProduct.title}
                className="rounded-2xl md:w-full w-[400px] object-cover"
              />
            </div>
            {/* Product Details */}
            <div className="flex flex-col gap-6">
              <h1 className="md:text-3xl font-bold text-gray-800">
                {singleProduct.title}
              </h1>
              <div className="text-gray-700">
                {singleProduct.brand?.toUpperCase()}/
                {singleProduct.category?.toUpperCase()}
              </div>
              <p className="text-xl text-red-500 font-bold">
                ${singleProduct.price}
                <span className="line-through text-gray-700 ml-2">
                  ${originalPrice}
                </span>
                <span className="bg-red-500 text-white px-4 py-2 ml-3 rounded-full">{Math.round(singleProduct.discountPercentage)}% discount</span>
              </p>
              <p className="text-gray-600">{singleProduct.description}</p>

            {/* Quantity Selector */}
            
            <div className="flex items-center gap-4">
                <label htmlFor="" className="text-sm font-medium text-gray-700">Quantity:</label>
                <input type="number" min={1} value={1} className="w-20 border border-gray-300 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-red-500"/>
            </div>

            <div className="flex gap-4 mt-4">
                <button onClick={()=>addToCart(singleProduct)}
                className="px-6 flex gap-2 py-2 text-lg bg-red-500 text-white rounded-md"><IoCartOutline className="w-6 h-6"/>Add to Cart</button>
            </div>  
            </div>
          </div>
        </div>
      ) : (
        <div className="flex justify-center items-center py-10 w-full min-h-[500px]">
          <LotieAnimation />
        </div>
      )}
    </>
  );
};

export default SingleProduct;
