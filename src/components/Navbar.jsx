import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";
import { MapPinIcon } from "lucide-react";
import React, { useContext, useState } from "react";
import { CgClose } from "react-icons/cg";
import { FaCaretDown } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { Link, NavLink } from "react-router-dom";
import { DataContext } from "../ContextApi/ContextApi";
import { HiMenuAlt1, HiMenuAlt3 } from "react-icons/hi";
import ResponsiveMenu from "./ResponsiveMenu";

const Navbar = ({ location, openDropDown, setOpenDropDown, getLocation }) => {
  const { cartItem } = useContext(DataContext);
  const [openNav, setOpenNav] = useState(false);

  const toggleDropDown = () => {
    setOpenDropDown(!openDropDown);
  };

  return (
    <div className="bg-white py-3 shadow-2xs px-4 md:px-0">
      <div className="max-w-6xl mx-auto flex justify-between items-center ">
        {/* logo section */}
        <div className="flex gap-7 items-center">
          <Link to={"/"}>
            <h1 className="font-bold text-3xl">
              <span className="text-red-500">Z</span>eptro
            </h1>
          </Link>

          <div className="md:flex gap-1 cursor-pointer text-gray-700 items-center hidden">
            <MapPinIcon className="text-red-500" />
            <span className="text-sm">
              {location ? (
                <div className="-space-y-2" flex text-sm>
                  <p>{location.county}</p>
                  {/* <p>{location.city}</p> */}
                  <p>{location.state}</p>
                </div>
              ) : (
                "Add Address"
              )}
            </span>
            <FaCaretDown onClick={toggleDropDown} />
          </div>
          {openDropDown ? (
            <div className="w-[220px] h-max shadow-2xl z-50 bg-white fixed top-15 left-60 border-2 p-5 border-gray-100 rounded-md">
              <h1 className="font-semibold mb-4 text-sm flex justify-between">
                Change Location{" "}
                <span onClick={toggleDropDown} className="h-5 w-5">
                  <CgClose />
                </span>
              </h1>
              <button
                onClick={getLocation}
                className="bg-red-500 text-white px-2 py-1 rounded-md cursor-pointer text-sm hover:bg-red-400"
              >
                Detect my location
              </button>
            </div>
          ) : null}
        </div>
        {/* menu section  */}

        <nav>
          <ul className="md:flex gap-7 items-center text-xl hidden">
            <NavLink
              to={"/"}
              className={({ isActive }) =>
                `${
                  isActive
                    ? "border-b-3 transition-all border-red-500"
                    : "text-black"
                }`
              }
            >
              <li>Home</li>
            </NavLink>
            <NavLink
              to={"/products"}
              className={({ isActive }) =>
                `${
                  isActive
                    ? "border-b-3 transition-all border-red-500"
                    : "text-black"
                }`
              }
            >
              <li>Products</li>
            </NavLink>
            <NavLink
              to={"/about"}
              className={({ isActive }) =>
                `${
                  isActive
                    ? "border-b-3 transition-all border-red-500"
                    : "text-black"
                }`
              }
            >
              <li>About</li>
            </NavLink>
            <NavLink
              to={"/contact"}
              className={({ isActive }) =>
                `${
                  isActive
                    ? "border-b-3 transition-all border-red-500"
                    : "text-black"
                }`
              }
            >
              <li>Contact</li>
            </NavLink>
          </ul>
        </nav>

        {/* cart section */}
        <div className="flex gap-7">
          <Link to={"/cart"} className="relative">
            <IoCartOutline className="h-7 w-7" />
            <span className="bg-red-500 px-1 rounded-full absolute -top-3 -right-3 text-white text-sm">
              {cartItem.length}
            </span>
          </Link>

          <div className="hidden md:block">
            <SignedOut>
              <SignInButton className="px-3 py-1 rounded-md bg-red-500 text-white cursor-pointer" />
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
          </div>

          {
            openNav ? <HiMenuAlt3 onClick={()=>setOpenNav(false)} className="h-7 w-7 md:hidden"/> : <HiMenuAlt1 onClick={()=>setOpenNav(true)} className="h-7 w-7 md:hidden"/>
          }
        </div>
      </div>
      <ResponsiveMenu openNav={openNav} setOpenNav={setOpenNav}/>
    </div>
  );
};

export default Navbar;
