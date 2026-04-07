import { MdFastfood } from "react-icons/md";
import { IoSearchOutline } from "react-icons/io5";
import { FaShoppingCart } from "react-icons/fa";
import React, { useContext, useEffect } from "react";
import { food_items, type foodI } from "../food";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { dataContext } from "../context/dataContext";
const Nav = () => {
  const { cart } = useSelector((state: RootState) => state.cartSlice);
  const context = useContext(dataContext)!;
  const { input, setInput, setCat, setShowCart } = context;
  useEffect(() => {
    const newList = food_items.filter((item: foodI) =>
      item.food_name.toLowerCase().includes(input.toLowerCase()),
    );
    setCat(newList);
  }, [input]);
  return (
    <div className="w-full h-[80px] px-8 py-2 flex items-center justify-between">
      <div className="h-[60px] w-[60px] bg-white flex items-center justify-center rounded-md shadow-lg">
        <MdFastfood className="text-[25px] text-green-400" />
      </div>
      <form
        onSubmit={(e: React.FormEvent) => e.preventDefault()}
        className="flex items-center gap-5 w-[45%] md:w-[70%] h-[60px] rounded-md bg-white px-3 shadow-lg"
      >
        <IoSearchOutline className="text-[20px] text-green-400" />
        <input
          value={input}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value)}
          className="outline-none text-[16px] md:text-[20px] w-[100%]"
          type="text"
          placeholder="search items.."
        />
      </form>
      <div
        onClick={() => setShowCart(true)}
        className="h-[60px] w-[60px] bg-white flex items-center justify-center rounded-md shadow-lg relative"
      >
        <FaShoppingCart className="text-[25px] text-green-400" />
        <span className="absolute text-green-400 font-bold top-0 right-2 text-[14px]">
          {cart.length}
        </span>
      </div>
    </div>
  );
};

export default Nav;
