import React from "react";
import { FiAlertTriangle, FiHome } from "react-icons/fi";

const PageNotFound = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center px-4">
      <div className="max-w-md w-full bg-white shadow-lg rounded-lg p-8 text-center">
        <FiAlertTriangle className="mx-auto text-[#fc7b34] w-16 h-16 mb-4" />
        <h1 className="text-4xl font-bold text-gray-800 mb-2">404</h1>
        <h2 className="text-2xl font-semibold text-gray-600 mb-4">
          Page Not Found
        </h2>
        <p className="text-gray-500 mb-8">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>
        <a
          href="/"
          className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-[#fc7b34] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#fc7b34]"
        >
          <FiHome className="mr-2" />
          Go to Homepage
        </a>
      </div>
    </div>
  );
};

export default PageNotFound;
