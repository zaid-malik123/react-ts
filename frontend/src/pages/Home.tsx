import { useContext  } from "react";
import Category, { type CategoryI } from "../Category";
import Nav from "../components/Nav";
import { food_items, type foodI } from "../food";
import { RxCross1 } from "react-icons/rx";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import type { CartItem } from "../redux/cartSlice";
import Card from "../components/Card";
import { dataContext } from "../context/dataContext";
import CartCard from "../components/CartCard";
import type { RootState } from "../redux/store";
const Home = () => {
  const context = useContext(dataContext)!;
  const { input, cat, setCat, showCart, setShowCart } = context;
  const { cart } = useSelector((state: RootState) => state.cartSlice);
  const subTotal = cart.reduce(
    (total, item) => total + item.qty * item.price,
    0,
  );
  const deliveryFee = 20;
  const taxes = Math.floor((subTotal * 0.5) / 100);
  const total = Math.floor(subTotal + deliveryFee + taxes);
  const category = (category: string) => {
    if (category === "All") {
      setCat(food_items);
    } else {
      const filterItem = food_items.filter(
        (item) => item.food_category === category,
      );
      setCat(filterItem);
    }
  };
  return (
    <div className="w-full min-h-screen bg-slate-200">
      <Nav />
      {input.length == 0 && (
        <div className="flex flex-wrap items-center justify-center gap-5 w-[100%]">
          {Category.map((item: CategoryI) => (
            <div
              onClick={() => category(item.name)}
              className="w-[140px] h-[150] bg-white flex flex-col gap-5 items-start justify-start p-5 rounded-lg text-[20px] font-semibold text-gray-700 shadow-xl hover:bg-green-200 transition-all duration-200 cursor-pointer"
            >
              {item.icon}
              {item.name}
            </div>
          ))}
        </div>
      )}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-5 pb-5">
        {cat.length > 0 ? (
          cat.map((item: foodI) => (
            <div key={item.id}>
              <Card item={item} />
            </div>
          ))
        ) : (
          <div className="text-xl text-green-600 font-semibold">
            No Dish Found
          </div>
        )}
      </div>
      <div
        className={`md:w-[40vw] w-full h-full bg-white fixed top-0 right-0 shadow-lg p-6 transition-all duration-500 transform overflow-y-auto ${
          showCart ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex justify-between items-center w-full">
          <h2 className="text-[20px] font-semibold text-green-600">
            Order Items
          </h2>
          <RxCross1
            onClick={() => setShowCart(false)}
            className="text-[20px] h-[30px] cursor-pointer hover:text-gray-600 font-bold text-green-600"
          />
        </header>
        {cart.length > 0 ? (
          <div>
            <div className="flex flex-col gap-8 mt-8">
              {cart.map((item: CartItem) => (
                <CartCard item={item} />
              ))}
            </div>
            <div className="w-full border-t-2 border-b-2 border-gray-400 mt-5 flex flex-col gap-4 p-8">
              <div className="w-full flex justify-between items-center">
                <span className="text-lg text-gray-700 font-semibold">
                  Subtotal
                </span>
                <span className="text-lg text-green-600 font-semibold">
                  Rs {subTotal}/-
                </span>
              </div>
              <div className="w-full flex justify-between items-center">
                <span className="text-lg text-gray-700 font-semibold">
                  Delivery Fee
                </span>
                <span className="text-lg text-green-600 font-semibold">
                  Rs {deliveryFee}/-
                </span>
              </div>
              <div className="w-full flex justify-between items-center">
                <span className="text-lg text-gray-700 font-semibold">Tax</span>
                <span className="text-lg text-green-600 font-semibold">
                  Rs {taxes}/-
                </span>
              </div>
            </div>
            <div className="w-full flex justify-between items-center p-8">
              <span className="text-lg text-gray-700 font-semibold">Total</span>
              <span className="text-lg text-green-600 font-semibold">
                Rs {total}/-
              </span>
            </div>
            <button
              onClick={() => toast.success("Order Placed")}
              className="w-full bg-green-500 text-center py-3 rounded-md text-white font-semibold hover:bg-green-500"
            >
              Place Order
            </button>
          </div>
        ) : (
          <div className="flex justify-center mt-10 text-2xl font-semibold text-green-600">
            Empty Card
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
