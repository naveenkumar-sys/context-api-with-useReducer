import React, { useContext } from "react";
import { CheckoutContext } from "../Context/CartContext";

const CartItem = ({ ele }) => {
  const { dispatch } = useContext(CheckoutContext);
  return (
    <div className="flex justify-between items-center border p-2 font-serif">
      <div>
        <h3 className="font-bold">{ele.title}x</h3>
        <img
          src={ele.image}
          alt={ele.title}
          className="w-18 h-18 object-contain"
        />
        <p className="text-xs font-bold border rounded-xl p-2 mt-2 w-40 text-fuchsia-800">
          ${ele.price}
        </p>
      </div>
      <div className="flex gap-2">
        <button
          className="px-2 bg-gray-400"
          onClick={() => dispatch({ type: "DECREASE", payload: ele.id })}
        >
          -
        </button>
        <span>{ele.quantity}</span>
        <button
          className="px-2 bg-gray-400"
          onClick={() => dispatch({ type: "INCREASE", payload: ele.id })}
        >
          +
        </button>
        <button
          className="px-2 bg-red-500 text-white"
          onClick={() => {
            dispatch({ type: "REMOVE", payload: ele });
          }}
        >
          X
        </button>
      </div>
    </div>
  );
};

export default CartItem;
