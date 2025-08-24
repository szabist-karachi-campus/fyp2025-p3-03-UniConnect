import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/UniConnect-logo.png";
import { Bounce, ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useAuth } from "../context/AuthContext";
import Loading from "../components/Loading";

const Login = () => {
  const { login, loading } = useAuth();
  const [role, setRole] = useState(null);
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRoleSelection = (selectedRole) => {
    setRole(selectedRole);
    setError("");
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!role) {
      setError("Please select a role.");
      return;
    }
    if (!credentials.email || !credentials.password) {
      setError("Please fill in all fields.");
      return;
    }

    const response = await login(role, credentials);
    if (response.success) {
      toast.success("Login successful! Redirecting to your Dashboard...");
      setTimeout(() => {
        navigate(`/${role}/dashboard`);
      }, 1500);
    } else {
      toast.error(response.message);
    }
  };

  const handleRegister = () => {
    navigate("/signup");
  };

  const handleForgotPassword = () => {
    navigate("/forgot-password");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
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
        <div className="flex flex-col items-center bg-white rounded-lg shadow-lg p-8 md:flex-row md:p-0 md:w-4/5 lg:w-3/5 h-full ">
          <div className="hidden md:flex md:w-1/3 lg:1/2 p-8 justify-center">
            <img
              src={logo}
              onClick={() => navigate("/")}
              alt="UniConnect Logo"
              className="w-60 h-60 object-contain cursor-pointer"
            />
          </div>
          <div className="w-full md:w-2/3 lg:1/2 p-6 space-y-6">
            <h2 className="text-3xl font-semibold text-center text-gray-900">
              Log In
            </h2>
            <div className="text-center">
              <p className="text-lg font-medium text-gray-700">
                Select Your Role
              </p>
              <div className="mt-4 flex justify-center gap-4 ">
                <button
                  className={`btn btn-secondary ${
                    role === "student"
                      ? "border-4 border-[#fc7b34] text-[#fc7b34]"
                      : "bg-white text-gray-800"
                  }`}
                  onClick={() => handleRoleSelection("student")}
                >
                  Student
                </button>
                <button
                  className={`btn btn-secondary ${
                    role === "institute"
                      ? "border-4 border-[#fc7b34] text-[#fc7b34]"
                      : "bg-white text-gray-800"
                  }`}
                  onClick={() => handleRoleSelection("institute")}
                >
                  Institute
                </button>
                <button
                  className={`btn btn-secondary ${
                    role === "admin"
                      ? "border-4 border-[#fc7b34] text-[#fc7b34]"
                      : "bg-white text-gray-800"
                  }`}
                  onClick={() => handleRoleSelection("admin")}
                >
                  Admin
                </button>
              </div>
            </div>
            {role && (
              <form className="space-y-4" onSubmit={handleSubmit}>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter Your Email Address"
                  className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#fc7b34]"
                  onChange={handleInputChange}
                  value={credentials.email}
                />
                <input
                  type="password"
                  name="password"
                  placeholder="Enter Your Password"
                  className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#fc7b34]"
                  onChange={handleInputChange}
                  value={credentials.password}
                />
                <button type="submit" className="w-full btn btn-primary">
                  Login
                </button>
                {error && (
                  <div className="text-red-500 text-center">{error}</div>
                )}
              </form>
            )}
            {role && (
              <div className="text-center mt-4">
                <button
                  className="text-[#fc7b34] font-medium underline"
                  onClick={handleForgotPassword}
                >
                  Forgot Password?
                </button>
              </div>
            )}
            {(role === "student" || role === "institute") && (
              <div className="text-center mt-4">
                <span className="text-gray-600">Don't have an account? </span>
                <button
                  className="text-[#fc7b34] font-medium"
                  onClick={handleRegister}
                >
                  Create Account
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;
