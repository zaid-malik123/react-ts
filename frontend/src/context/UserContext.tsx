import { useState } from "react";
import { dataContext, type DataContextType } from "./dataContext";
import { food_items } from "../food";
import type { foodI } from "../food";

const UserContext = ({ children }: { children: React.ReactNode }) => {
  const [input, setInput] = useState<string>("");
  const [cat, setCat] = useState<foodI[]>(food_items);
  const [showCart, setShowCart] = useState<boolean>(false);

  const data: DataContextType = {
    input,
    setInput,
    cat,
    setCat,
    showCart,
    setShowCart,
  };

  return (
    <dataContext.Provider value={data}>
      {children}
    </dataContext.Provider>
  );
};

export default UserContext;