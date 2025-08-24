import React, { useState } from "react";
import logo from "../assets/UniConnect-logo.png";
import { Bounce, toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Loading from "../components/Loading";
import api from "../utils/api";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (email === "") {
      toast.error("Please enter your email!");
      return;
    }
    setLoading(true);

    try {
      const response = await api.post("/forgot-password", { email });
      console.log(response);

      toast.success(response?.data?.message || "Reset link sent successfully!");

      setTimeout(() => {
        navigate("/login");
      }, 3000);
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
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
      {!loading ? (
        <div className="flex flex-col items-center bg-white rounded-lg shadow-lg p-8 md:w-2/5">
          <div className="hidden sm:flex justify-center p-4 h-32 w-full">
            <img
              src={logo}
              onClick={() => navigate("/")}
              alt="UniConnect Logo"
              className="w-full h-full object-contain cursor-pointer"
            />
          </div>
          <div className="w-full px-10 py-4 space-y-6 h-full">
            <h2 className="text-3xl font-semibold text-center text-gray-900">
              Reset Password
            </h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                type="email"
                name="email"
                placeholder="Enter Your Email Address"
                className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#fc7b34]"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
              />
              <button
                type="submit"
                className="w-full bg-[#fc7b34] hover:bg-[#e56e2f] text-white font-semibold rounded-full py-2 transition"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      ) : (
        <Loading />
      )}
    </div>
  );
};

export default ForgotPassword;
