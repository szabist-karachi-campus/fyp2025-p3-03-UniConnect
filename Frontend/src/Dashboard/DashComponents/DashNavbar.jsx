import React, { useState } from "react";
import logo from "../../assets/UniConnect-logo.png";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { FaBars } from "react-icons/fa";

const DashNavbar = ({ setIsOpen }) => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [userName, setUserName] = useState(
    JSON.parse(localStorage.getItem("username") || "User")
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    logout();
    navigate("/login");
  };

  return (
    <header className=" bg-white shadow flex items-center justify-between px-6 py-4">
      <div className="flex items-center space-x-4">
        <FaBars
          className="md:hidden cursor-pointer text-xl"
          onClick={() => setIsOpen(true)}
        />
        <img src={logo} alt="Logo" className="w-10" />
        <span className="hidden sm:block text-xl font-semibold">UniConnect</span>
      </div>
      <div className="flex items-center space-x-4">
        <span className="font-semibold">{userName}</span>
        <button
          className="bg-red-500 text-white px-4 py-2 rounded"
          onClick={handleLogout}
        >
          Log Out
        </button>
      </div>
    </header>
  );
};

export default DashNavbar;
