import React, { useState } from "react";
import logo from "../assets/UniConnect-logo.png";
import { Link, useNavigate } from "react-router-dom";
import { Bounce, toast, ToastContainer } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import Loading from "../components/Loading";

const Signup = () => {
  const initialUserDetail = { name: "", email: "", password: "", role: "" };
  const [data, setData] = useState(initialUserDetail);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { signup, loading } = useAuth();
  const handleInput = (event) => {
    const { name, value } = event.target;
    setData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleRoleSelection = (selectedRole) => {
    setData((prevData) => ({ ...prevData, role: selectedRole }));
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!data.role) {
      setError("Please select a role.");
      return;
    }
    if (!data.name || !data.email || !data.password) {
      setError("Please fill all the fields.");
      return;
    }

    const response = await signup(data.role, data);
    if (response.success) {
      toast.success("Signup Successful! You are now logged in.");
      setTimeout(() => {
        navigate(`/${data.role}-info`);
      }, 1000);
    } else {
      setError(response.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
      {loading ? (
        <Loading />
      ) : (
        <div className="flex flex-col items-center bg-white rounded-lg shadow-lg p-8 md:flex-row md:p-0 md:w-4/5 lg:w-3/5">
          <div className="hidden md:flex md:w-1/2 p-8 justify-center">
            <img
              src={logo}
              onClick={() => navigate("/")}
              alt="UniConnect Logo"
              className="w-60 h-60 object-contain cursor-pointer"
            />
          </div>
          <div className="w-full md:w-1/2 p-6 space-y-6">
            <h2 className="text-3xl font-semibold text-center text-gray-900">
              Sign Up
            </h2>
            <div className="text-center">
              <p className="text-lg font-medium text-gray-700">
                Select Your Role
              </p>
              <div className="mt-4 flex justify-center gap-4">
                <button
                  type="button"
                  className={`btn btn-secondary ${
                    data.role === "student"
                      ? "border-4 border-[#fc7b34] text-[#fc7b34]"
                      : "bg-white text-gray-800"
                  }`}
                  onClick={() => handleRoleSelection("student")}
                >
                  Student
                </button>
                <button
                  type="button"
                  className={`btn btn-secondary ${
                    data.role === "institute"
                      ? "border-4 border-[#fc7b34] text-[#fc7b34]"
                      : "bg-white text-gray-800"
                  }`}
                  onClick={() => handleRoleSelection("institute")}
                >
                  Institute
                </button>
              </div>
            </div>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Enter Your Name"
                className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#fc7b34]"
                onChange={handleInput}
              />
              <input
                type="email"
                name="email"
                placeholder="Enter Your Email Address"
                className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#fc7b34]"
                onChange={handleInput}
              />
              <input
                type="password"
                name="password"
                placeholder="Enter Your Password"
                className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#fc7b34]"
                onChange={handleInput}
              />
              <button type="submit" className="w-full btn btn-primary">
                Sign Up
              </button>
              <p className="text-center text-gray-700">
                Aleady have an account?{" "}
                <Link to="/login" className="text-primaryColor font-bold">
                  Login
                </Link>
              </p>
              {error && (
                <div className="text-red-500 text-center text-lg">{error}</div>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Signup;
