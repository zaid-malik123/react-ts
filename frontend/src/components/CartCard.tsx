import { RiDeleteBin5Line } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { DecrementQty, IncrementQty, RemoveItem, type CartItem } from "../redux/cartSlice";
import type { AppDispatch } from "../redux/store";

type Props = {
  item: CartItem
}

const CartCard = ({ item }: Props) => {
  const dispatch = useDispatch<AppDispatch>();
  const { id, food_name, food_image, price, qty } = item;

  return (
    <div className="w-full p-4 mb-4 rounded-2xl shadow-md border border-gray-200 bg-white flex justify-between items-center hover:shadow-lg transition-all duration-300">
      
      {/* Left Section */}
      <div className="flex items-center gap-4 w-[70%]">
        {/* Image */}
        <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 border border-gray-200">
          <img className="w-full h-full object-cover" src={food_image} alt={food_name} />
        </div>

        {/* Name & Quantity */}
        <div className="flex flex-col gap-3">
          <span className="text-gray-800 text-lg font-semibold">{food_name}</span>

          {/* Quantity Controls */}
          <div className="flex items-center w-28 h-10 rounded-lg overflow-hidden border border-green-400 shadow-sm">
            <button
              onClick={() => dispatch(DecrementQty(id))}
              className="w-1/3 h-full text-lg text-green-600 bg-white hover:bg-gray-100 flex items-center justify-center"
            >
              -
            </button>
            <span className="w-1/3 h-full flex items-center justify-center text-green-600 font-semibold bg-gray-50">
              {qty}
            </span>
            <button
              onClick={() => dispatch(IncrementQty(id))}
              className="w-1/3 h-full text-lg text-green-600 bg-white hover:bg-gray-100 flex items-center justify-center"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex flex-col items-end gap-4">
        <span className="text-green-600 text-lg font-bold">₹ {price}</span>
        <RiDeleteBin5Line
          onClick={() => dispatch(RemoveItem(id))}
          className="text-red-500 text-2xl cursor-pointer hover:text-red-600 transition-all duration-200"
        />
      </div>
    </div>
  );
};

export default CartCard;