import { useUser } from "@clerk/clerk-react";
import React from "react";
import { Navigate, useNavigate } from "react-router-dom";

const ProtectedRoutes = ({ children }) => {
  const { user } = useUser();
const navigate = useNavigate();
  return (
    <div>
      {user ? (
        children
      ) : (
        <div className="flex flex-col items-center justify-center gap-3 h-[600px]">
          <h1 className="text-red-500/80 font-bold text-5xl">
            Please Login First!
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

export default ProtectedRoutes;
