import { TiThSmallOutline } from "react-icons/ti";
import { TbSoup } from "react-icons/tb";
import { MdFreeBreakfast } from "react-icons/md";
import { FaBowlFood } from "react-icons/fa6";
import { MdOutlineRestaurantMenu } from "react-icons/md";
import { FaPizzaSlice } from "react-icons/fa6";
import { FaHamburger } from "react-icons/fa";
import type React from "react";

export interface CategoryI {
    id: number,
    name: string,
    icon: React.ReactNode
}

const Category: CategoryI[] = [
    {
        id: 1,
        name:"All",
        icon: <TiThSmallOutline className="w-[60px] h-[60px] text-green-500" />
    },
     {
        id: 2,
        name:"breakfast",
        icon: <MdFreeBreakfast className="w-[60px] h-[60px] text-green-500" />
    },
     {
        id: 3,
        name:"soups",
        icon: <TbSoup className="w-[60px] h-[60px] text-green-500" />
    },
     {
        id: 4,
        name:"pasta",
        icon: <FaBowlFood className="w-[60px] h-[60px] text-green-500" />
    },
     {
        id: 5,
        name:"main_course",
        icon: <MdOutlineRestaurantMenu className="w-[60px] h-[60px] text-green-500" />
    },
     {
        id: 6,
        name:"pizza",
        icon: <FaPizzaSlice className="w-[60px] h-[60px] text-green-500" />
    },
     {
        id: 7,
        name:"burger",
        icon: <FaHamburger className="w-[60px] h-[60px] text-green-500" />
    },
]

export default Category;
