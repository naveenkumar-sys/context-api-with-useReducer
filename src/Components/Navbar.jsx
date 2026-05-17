import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { CheckoutContext } from "../Context/CartContext";

const Navbar = () => {
    const{cart}=useContext(CheckoutContext)
  return (
    <div>
      <div className="bg-black text-white w-full fixed top-0 left-0 z-50 py-5 px-5 flex justify-between items-center shadow-md ">
        <Link to="/">
          <h1 className="text-3xl font-bold ">Shopify!</h1>
        </Link>
        <Link to="/cart">
          <FaShoppingCart className="text-4xl" />
        </Link>
        <div className="bg-white w-5 h-5 text-center rounded-full absolute right-3 top-3 text-white text-sm">
          <p className="text-black">{cart.length}</p>
        </div>
      </div>
      {/* Add spacing so page content does not go under fixed navbar */}
      <div className="h-20"></div>
    </div>
  );
};

export default Navbar;
