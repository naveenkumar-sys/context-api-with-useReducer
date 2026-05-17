import { createContext, useReducer } from "react";

export const CheckoutContext = createContext();

const initialState = [];

const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD": {
      const exist = state.find((item) => item.id === action.payload.id);
      if (exist) return state;

      return [...state, { ...action.payload, quantity: 1 }];
    }

    case "REMOVE": {
      return state.filter((item) => item.id !== action.payload.id);
    }

    case "INCREASE": {
      return state.map((item) =>
        item.id === action.payload
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    case "DECREASE": {
      return state.map((item) =>
        item.id === action.payload && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );
    }

    default:
      return state;
  }
};

// ✅ Provider
export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, initialState);

  return (
    <CheckoutContext.Provider value={{ cart, dispatch }}>
      {children}
    </CheckoutContext.Provider>
  );
};
