import React, { useState, useEffect } from "react";
import { Bounce, toast, ToastContainer } from "react-toastify";

const StudentInfo = () => {
  const [studentDetails, setStudentDetails] = useState(
    JSON.parse(localStorage.getItem("StudentDetails")) || {
      firstName: "",
      lastName: "",
      phoneNumber: "",
      address: "",
      city: "",
      age: "",
      yearOfGraduation: "",
      grade: "",
      preferredField: "",
    }
  );

  const handleInput = (event) => {
    const { name, value } = event.target;
    setStudentDetails({ ...studentDetails, [name]: value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (Object.values(studentDetails).some((field) => field.trim() === "")) {
      toast.error("Please fill all the fields!", {
        position: "top-center",
      });
      return;
    }

    localStorage.setItem("StudentDetails", JSON.stringify(studentDetails));
    toast.success("Student Details Saved!", {
      position: "top-center",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });
  };

  return (
    <div className="flex justify-center bg-gray-100 p-4">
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
      <div className="w-full sm:w-3/4 p-10 bg-white rounded-lg shadow-lg space-y-4 my-10">
        <h2 className="text-2xl font-bold mb-6 text-left">
          Student Information
        </h2>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={studentDetails.firstName}
            className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#fc7b34]"
            onChange={handleInput}
          />
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={studentDetails.lastName}
            className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#fc7b34]"
            onChange={handleInput}
          />
          <input
            type="text"
            name="phoneNumber"
            placeholder="Phone Number"
            value={studentDetails.phoneNumber}
            className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#fc7b34]"
            onChange={handleInput}
          />
          <input
            type="text"
            name="address"
            placeholder="Address"
            value={studentDetails.address}
            className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#fc7b34]"
            onChange={handleInput}
          />
          <input
            type="text"
            name="city"
            placeholder="City"
            value={studentDetails.city}
            className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#fc7b34]"
            onChange={handleInput}
          />
          <input
            type="number"
            name="age"
            placeholder="Enter Your Age"
            value={studentDetails.age}
            className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#fc7b34]"
            onChange={handleInput}
          />
          <input
            type="number"
            name="yearOfGraduation"
            placeholder="Year of Graduation"
            value={studentDetails.yearOfGraduation}
            className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#fc7b34]"
            onChange={handleInput}
          />
          <input
            type="text"
            name="grade"
            placeholder="Enter Your Grade"
            value={studentDetails.grade}
            className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#fc7b34]"
            onChange={handleInput}
          />
          <input
            type="text"
            name="preferredField"
            placeholder="Enter Your Preferred Field"
            value={studentDetails.preferredField}
            className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#fc7b34]"
            onChange={handleInput}
          />
          <button
            type="submit"
            className="w-full bg-[#00afee] text-white py-2 px-4 rounded-full hover:bg-[#e96a2e] transition duration-200"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default StudentInfo;
