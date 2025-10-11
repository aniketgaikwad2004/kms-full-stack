import React, { useContext, useEffect, useState } from "react";
import { assets } from "../../assets/assets";
import { Link } from "react-router-dom";
import { AppContext } from "../../context/AppContext";
import { UserButton, useUser } from "@clerk/clerk-react";

const Navbar = ({ bgColor }) => {
  const { isEducator } = useContext(AppContext);
  const { user } = useUser();

  const [visible, setVisible] = useState(false);

  // Trigger animation when component mounts
  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  if (!isEducator || !user) return null;

  return (
    <div
      className={`flex z-40 items-center justify-between px-4 md:px-8 py-3 border-b border-gray-300 ${bgColor} bg-[#fef6f1] text-gray-700 fixed top-0 right-0 left-0 shadow-sm transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-5"
      }`}
    >
      {/* Logo */}
      <Link to="/">
        <img
          src={assets.logo}
          alt="Logo"
          className="w-28 lg:w-32 rounded-full"
        />
      </Link>

      {/* User Info */}
      <div className="flex items-center gap-5 relative">
        <p className="font-medium text-[#4b3f3c]">
          Hi! {user.fullName}
        </p>
        <UserButton />
      </div>
    </div>
  );
};

export default Navbar;
