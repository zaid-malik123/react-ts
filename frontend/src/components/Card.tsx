import { FaLeaf } from "react-icons/fa6";
import { GiChickenOven } from "react-icons/gi";
import { useDispatch } from "react-redux";
import { AddItem } from "../redux/cartSlice";
import { toast } from "react-toastify";
import type { AppDispatch } from "../redux/store";
import type { foodI } from "../food";

type props = {
  item: foodI;
};

const Card = ({ item }: props) => {
  const dispatch = useDispatch<AppDispatch>();
  const { food_name, food_type, food_image, price } = item;
  return (
    <div className="w-[300px] h-[350px] bg-white p-3 rounded-lg flex flex-col gap-5 shadow-lg hover:border-2 border-green-300">
      <div className="w-full h-[50%] overflow-hidden rounded-md">
        <img className="w-full h-full object-cover" src={food_image} alt="" />
      </div>
      <div>
        <h3 className="text-xl font-semibold">{food_name}</h3>
      </div>
      <div className="flex justify-between">
        <span className="text-green-500 font-bold text-xl">Rs {price}/-</span>
        <div className="flex items-center gap-2 text-green-500 font-bold text-xl">
          {food_type === "veg" ? <FaLeaf /> : <GiChickenOven />}
          <span>{food_type}</span>
        </div>
      </div>
      <button
        onClick={() => {
          dispatch(
            AddItem({...item, qty: 1}),
          );
          toast.success("Item added...");
        }}
        className="w-full bg-green-600 text-center py-3 rounded-md text-white font-semibold hover:bg-green-500"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default Card;
