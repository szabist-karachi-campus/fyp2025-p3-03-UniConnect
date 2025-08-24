import React from "react";

const AddInstitute = ({ error, handleInput, handleSubmit, setModalShow }) => {
  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 transition-opacity"
      onClick={() => setModalShow(false)}
    >
      <div
        className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md mx-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-2xl font-semibold mb-4">Add Institute</h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Enter Institute Name"
            className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#fc7b34]"
            onChange={handleInput}
          />
          <input
            type="email"
            name="email"
            placeholder="Enter Institute Email Address"
            className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#fc7b34]"
            onChange={handleInput}
          />
          <input
            type="password"
            name="password"
            placeholder="Enter Institute Password"
            className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#fc7b34]"
            onChange={handleInput}
          />
          <button type="submit" className="w-full btn btn-primary text-white">
            Add Institute
          </button>
          {error && <div className="text-red-500 text-sm">{error}</div>}
        </form>{" "}
        <button
          className="absolute top-4 right-4 text-gray-500 hover:text-red-600 text-2xl font-bold"
          onClick={() => setModalShow(false)}
        >
          ✖
        </button>
      </div>
    </div>
  );
};

export default AddInstitute;
