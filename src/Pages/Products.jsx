import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { CheckoutContext } from "../Context/CartContext";


const Products = () => {
  const [products, setProducts] = useState([]);
  const { cart, dispatch } = useContext(CheckoutContext)

  const handleAdd = (ele) => {
    dispatch({ type: "ADD", payload: ele });
  };

  const handleRemove = (ele) => {
    dispatch({ type: "REMOVE", payload: ele });
  };

  const fetchData = async () => {
    try {
      const res = await axios.get("https://fakestoreapi.com/products");
      setProducts(res.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);
  // console.log(products);

  return (
    <div className="flex justify-center items-center flex-wrap gap-5 mt-5">
      {products.map((ele) => {
        return (
          <div
            key={ele.id}
            className="w-70  rounded-md  items-stretch h-full flex flex-col justify-between bg-[#F4F6FB] shadow-xl hover:scale-95 border  border-black"
          >
            <div className=" flex flex-col items-center gap-3 p-3  ">
              <img
                className="object-contain overflow-hidden w-50 h-40"
                src={ele.image}
                alt="Product-image"
              />
              <h2 className="font-bold line-clamp-1">{ele.title}</h2>
              <p className="text-gray-700 line-clamp-3 text-sm  text-center w-full">
                {ele.description}
              </p>
            </div>
            <div className="flex justify-between p-4">
              <p className="text-lg font-semibold">${ele.price}</p>
              {cart.some((item) => item.id === ele.id) ? (
                <button
                  className="text-white bg-linear-to-r from-red-400 via-red-500 to-red-600 hover:bg-linear-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800   font-medium rounded-md text-sm px-2 py-1.5 text-center leading-5 cursor-pointer"
                  onClick={() => {
                    handleRemove(ele);
                  }}
                >
                  Remove From Cart
                </button>
              ) : (
                <button
                  className="bg-black text-white  hover:bg-linear-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-md text-sm px-4 py-2.5 text-center leading-5 cursor-pointer"
                  onClick={() => handleAdd(ele)}
                >
                  Add to cart
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Products;
