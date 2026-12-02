import React from 'react';
import Logo from '../assets/Logo.png'
import { IoMdSearch,  } from "react-icons/io";
import DarkMode from "./DarkMode.jsx";
import { FaCartShopping } from 'react-icons/fa6';
import { FaCaretDown, } from "react-icons/fa";


const Menu = [
    {
        id: 1,
        name: "Home",
        link: "/#",
    },
    {
        id: 2,
        name: "Top Rated",
        link: "/#",
    },
    {
        id: 3,
        name: "Kids Wear",
        link: "/#",
    },
    {
        id: 4,
        name: "Mens Wear",
        link: "/#",
    },

]

const DropDownCaret=[
    {
        id:1,
        name:"Trending Products",
        link:"/#"
    },
    {
        id:2,
        name:"Best Selling",
        link:"/#"
    },
    {
        id:3,
        name:"Top Rated",
        link:"/#"
    },
]

const Navbar = () => {
  return (
    <div className="shadow-md bg-white dark:bg-gray-900 dark:text-white">
    <div className="bg-orange-200 py-3 sm:py-0 ">
        {/*upper Navbar*/}
        <div className="container flex justify-between items-center">
            <div >
                <a href="#" className="font-bold text-2xl sm:text-3xl flex gap-2" >
                    <img src={Logo} alt="logo"
                         className="logo w-10 "/>Shopsy
                </a>
            </div>
            {/*search bar and other button*/}
            <div className=" realtive group hidden sm:block">
                <input type="text" placeholder="Search..."
                className="w-[200px] sm:w-[200px] group-hover:w-[300px] transition-all duration-100 rounded-full border border-gray-300  px-2 py-1 focus:outline-none focus:shadow-outline focus:border-primary"/>
                <IoMdSearch
                className="text-gray-500 group-hover:text-primary absolute top-1 translate-y-1/2 translate-x-12" />

            </div>
            {/*Order Button*/}

            <button className="bg-orange-400 transition-all duration-200 dark:text-white py-1 px-4 rounded-full flex items-center gap-3 group-hover:bg-active" onClick={()=> alert("Ordering not available yet ")}>
                <span className="group-hover:border border-active">Order</span>
                <FaCartShopping/>
            </button>

            {/*DarkMode Switch*/}

            <div>
                <DarkMode/>
            </div>
        </div>


    </div>
<div className=" flex justify-center">
    {/*lower Navebr*/}

    <ul className="sm:flex hidden items-center gap-6">
        {
            Menu.map((data) =>(
                <li key={data.id}>
                    <a href={data.link}
                    className="inline-block px-4 hover:text-[#00DC82]">{data.name}</a>

                </li>


            ))
        }

        {/*Simple dropdoun*/}

        <li className="group relative cursor-pointer">
            <a href="#"
               className="flex items-center gap-[2px] py-2 hover:text-[#00DC82]">
                Trending Products
                <span>
                    <FaCaretDown
                    className="transition-all duration-100  group-hover:rotate-180"/>
                </span>
            </a>
            <div className="absolute z-100 bg-black-200 hidden group-hover:block w-[150px] rounded-md
            bg-white p-2 text-black">
                <ul className="">

                        {
                            DropDownCaret.map((data) =>(
                                <li key={data.id}>
                                    <a href={data.link}
                                    className="inline-block w-full rounded-md p-2 hover:bg-primary/20">{data.name}</a>
                                </li>
                            ))
                        }

                </ul>
            </div>
        </li>
    </ul>
</div>
      </div>
  );
};

export default Navbar;