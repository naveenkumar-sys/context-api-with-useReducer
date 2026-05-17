import React, { useContext} from "react";

import CartItem from "../Components/CartItem";
import { CheckoutContext } from "../Context/CartContext";

const Cart = () => {
  const { cart } = useContext(CheckoutContext);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-extrabold md-4 font-serif flex justify-center items-center text-black mb-10">
        Cart
        <span className="w-10 h-10 object-contain">
          <img
            src="https://cdn-icons-png.flaticon.com/512/5993/5993827.png"
            alt="cart"
          />
        </span>
      </h1>
      {cart.length === 0 ? (
        <div className="text-2xl font-extrabold font-serif mb-4 flex justify-center items-center">
          Your Cart is Empty
          <span className="w-32 h-32 object-contain">
            <img
              src="https://i.pinimg.com/736x/2e/ac/fa/2eacfa305d7715bdcd86bb4956209038.jpg"
              alt="cart"
            />
          </span>
        </div>
      ) : (
        <div>
          {cart.map((ele) => (
            <CartItem key={ele.id} ele={ele} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Cart;
