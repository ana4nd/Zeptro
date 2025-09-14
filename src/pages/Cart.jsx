import React, { useContext, useState } from "react";
import { DataContext } from "../ContextApi/ContextApi";
import { FaRegTrashAlt } from "react-icons/fa";
import { LuNotebook } from "react-icons/lu";
import { MdDeliveryDining } from "react-icons/md";
import { GiShoppingBag } from "react-icons/gi";
import { useUser } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";

const Cart = ({ location, getLocation }) => {
  const { cartItem, updateQuantity, deleteItem } = useContext(DataContext);
  const { user } = useUser();
  const navigate = useNavigate();

  // Local state for form fields
  const [fullName, setFullName] = useState(user?.fullName || "");
  const [address, setAddress] = useState(location?.county || "");
  const [stateVal, setStateVal] = useState(location?.state || "");
  const [postcode, setPostcode] = useState(location?.postcode || "");
  const [country, setCountry] = useState(location?.country || "");
  const [phone, setPhone] = useState("");
  const [promoCode, setPromoCode] = useState("");

  const totalPrice = cartItem.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleSubmit = () => {
    console.log({
      fullName,
      address,
      stateVal,
      postcode,
      country,
      phone,
    });
    // Add your submit logic here
  };

  return (
    <div className="mt-10 max-w-6xl mx-auto md:mb-5 px-4 md:px-0">
      {cartItem.length > 0 ? (
        <div>
          <h1 className="font-bold text-2xl">My Cart ({cartItem.length})</h1>

          {/* Cart Items */}
          <div className="mt-10">
            {cartItem.map((item) => (
              <div
                key={item.id}
                className="bg-gray-100 p-5 rounded-md flex items-center justify-between mt-3 w-full"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.images}
                    alt={item.title}
                    className="w-20 h-20 rounded-md"
                  />
                  <div>
                    <h1 className="md:w-[300px] line-clamp-2">{item.title}</h1>
                    <p className="text-red-500 font-semibold text-lg">
                      ${item.price}
                    </p>
                  </div>
                </div>
                <div className="bg-red-500 text-white flex gap-4 p-2 rounded-md font-bold text-xl">
                  <button onClick={() => updateQuantity(item.id, "decrease")}>
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, "increase")}>
                    +
                  </button>
                </div>
                <span className="hover:bg-white/60 transition-all rounded-full p-3 hover:shadow-2xl">
                  <FaRegTrashAlt
                    onClick={() => deleteItem(item.id)}
                    className="text-red-500 text-2xl cursor-pointer"
                  />
                </span>
              </div>
            ))}
          </div>

          {/* Delivery Info & Summary */}
          <div className="grid md:grid-cols-2 md:gap-20 grid-col-1 gap-10 mb-5">
            {/* Delivery Info */}
            <div className="bg-gray-100 rounded-md p-7 mt-4 space-y-2">
              <h1 className="text-gray-800 font-bold text-xl">Delivery Info</h1>
              <div className="flex flex-col space-y-1">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="p-2 rounded-md"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>
              <div className="flex flex-col space-y-1">
                <label>Address</label>
                <input
                  type="text"
                  placeholder="Enter your address"
                  className="p-2 rounded-md"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>
              <div className="flex w-full gap-5">
                <div className="flex flex-col space-y-1 w-full">
                  <label>State</label>
                  <input
                    type="text"
                    placeholder="Enter your state"
                    className="p-2 rounded-md w-full"
                    value={stateVal}
                    onChange={(e) => setStateVal(e.target.value)}
                  />
                </div>
                <div className="flex flex-col space-y-1 w-full">
                  <label>PostCode</label>
                  <input
                    type="text"
                    placeholder="Enter your Postcode"
                    className="p-2 rounded-md w-full"
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex w-full gap-5">
                <div className="flex flex-col space-y-1 w-full">
                  <label>Country</label>
                  <input
                    type="text"
                    placeholder="Enter your Country"
                    className="p-2 rounded-md w-full"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                  />
                </div>
                <div className="flex flex-col space-y-1 w-full">
                  <label>Phone no</label>
                  <input
                    type="number"
                    placeholder="Enter your Number"
                    className="p-2 rounded-md w-full"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>
              <button
                onClick={handleSubmit}
                className="bg-red-500 text-white px-3 py-1 rounded-md cursor-pointer mt-3"
              >
                Submit
              </button>
              <div className="flex items-center justify-center w-full text-gray-700">
                ------OR------
              </div>
              <div className="flex justify-center">
                <button
                  onClick={getLocation}
                  className="bg-red-500 text-white px-3 py-1 rounded-md cursor-pointer mt-3"
                >
                  Detect Location
                </button>
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-white border border-gray-100 shadow-xl rounded-md p-7 mt-4 space-y-2 h-max">
              <h1 className="text-gray-800 font-bold text-xl">Order Summary</h1>
              <div className="flex justify-between items-center">
                <h1 className="flex gap-1 items-center text-gray-700">
                  <LuNotebook />
                  Total Items
                </h1>
                <p>${totalPrice.toFixed(2)}</p>
              </div>
              <div className="flex justify-between items-center">
                <h1 className="flex gap-1 items-center text-gray-700">
                  <MdDeliveryDining />
                  Delivery Charge
                </h1>
                <p className="text-red-500 font-semibold">
                  <span className="line-through text-gray-600 mr-2">$25</span>
                  FREE
                </p>
              </div>
              <div className="flex justify-between items-center">
                <h1 className="flex gap-1 items-center text-gray-700">
                  <GiShoppingBag />
                  Handling Charge
                </h1>
                <p className="text-red-500 font-semibold">$5</p>
              </div>
              <hr className="text-gray-200 mt-2" />
              <div className="flex justify-between items-center">
                <h1 className="font-semibold text-lg">Grand Total</h1>
                <p className="font-semibold text-lg">
                  ${(totalPrice + 5).toFixed(2)}
                </p>
              </div>
              <div>
                <h1 className="font-semibold text-gray-700 mb-3 mt-7">
                  Apply Promo Code
                </h1>
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Enter Code"
                    className="w-full p-2 rounded-md border border-gray-300"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                  />
                  <button className="bg-white text-black border border-gray-200 px-4 cursor-pointer py-1 rounded-md">
                    Apply
                  </button>
                </div>
              </div>
              <button className="bg-red-500 text-white px-3 py-2 rounded-md cursor-pointer mt-3 w-full">
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-3 h-[600px]">
          <h1 className="text-red-500/80 font-bold text-5xl">
            Oh no! Your Cart is Empty
          </h1>
          <button
            onClick={() => navigate("/products")}
            className="bg-red-500 text-white px-3 py-2 rounded-md cursor-pointer mt-3"
          >
            Continue Shopping
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;
