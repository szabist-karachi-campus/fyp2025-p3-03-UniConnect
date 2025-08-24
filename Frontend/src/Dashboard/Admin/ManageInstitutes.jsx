import React, { useState } from "react";
import { FaSearch, FaEdit, FaCheck, FaBan, FaTrash } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";
import { useAuth } from "../../context/AuthContext";
import { Bounce, toast, ToastContainer } from "react-toastify";
import api from "../../utils/api";
import AddInstitute from "./AddInstitute";

const initialInstitutes = [
  {
    id: 1,
    name: "SZABIST",
    location: "Karachi, Pakistan",
    type: "University",
    status: "active",
  },
  {
    id: 2,
    name: "IBA",
    location: "Karachi, Pakistan",
    type: "University",
    status: "pending",
  },
  {
    id: 3,
    name: "Anees Hussain",
    location: "Karachi, Pakistan",
    type: "Institute",
    status: "active",
  },
  {
    id: 4,
    name: "SZABIST",
    location: "Gharo, Pakistan",
    type: "University",
    status: "suspended",
  },
  {
    id: 5,
    name: "Suffa",
    location: "Karachi, Pakistan",
    type: "University ",
    status: "active",
  },
];

const ManageInstitutes = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    role: "institute",
  });
  const { signup } = useAuth();
  const [institutes, setInstitutes] = useState(initialInstitutes);
  const [searchTerm, setSearchTerm] = useState("");
  const [modalShow, setModalShow] = useState(false);
  const [error, setError] = useState("");
  const [editingInstitute, setEditingInstitute] = useState(null);

  const filteredInstitutes = institutes.filter(
    (institute) =>
      institute.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      institute.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      institute.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEdit = (institute) => {
    setEditingInstitute({ ...institute });
  };

  const handleSave = () => {
    setInstitutes(
      institutes.map((inst) =>
        inst.id === editingInstitute.id ? editingInstitute : inst
      )
    );
    setEditingInstitute(null);
  };

  const handleCancel = () => {
    setEditingInstitute(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditingInstitute((prev) => ({ ...prev, [name]: value }));
  };

  const handleStatusChange = (id, newStatus) => {
    setInstitutes(
      institutes.map((inst) =>
        inst.id === id ? { ...inst, status: newStatus } : inst
      )
    );
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this institute?")) {
      setInstitutes(institutes.filter((inst) => inst.id !== id));
    }
  };

  const handleInput = (event) => {
    const { name, value } = event.target;
    setData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!data.name || !data.email || !data.password) {
      toast.error("Please fill all the fields.");
      return;
    }

    try {
      const response = await api.post(`/institute/register`, data);
      console.log(response);

      toast.success("Institute Added Successfully!");
      setModalShow(false);
    } catch (error) {
      console.log(error);
      toast.error(
        error.response?.data?.message ||
          "Failed to add Institute. Please try again later!"
      );
    }
  };

  return (
    <div className="container mx-auto p-4">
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
      <div className="flex justify-between items-center w-full">
        <h1 className="text-2xl font-bold mb-4">Institute Management</h1>
        <button
          className="flex justify-center items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          onClick={() => setModalShow(true)}
        >
          <FaPlus />
          <span className="ml-2">Add Institute</span>
        </button>
      </div>
      <div className="mb-4 relative">
        <input
          type="text"
          placeholder="Search institutes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-2 pl-10 border rounded-md outline-primaryColor outline-1"
        />
        <FaSearch className="absolute left-3 top-3 text-gray-400" />
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead>
            <tr className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
              <th className="py-3 px-6 text-left">Name</th>
              <th className="py-3 px-6 text-left">Location</th>
              <th className="py-3 px-6 text-left">Type</th>
              <th className="py-3 px-6 text-left">Status</th>
              <th className="py-3 px-6 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm font-light">
            {filteredInstitutes.map((institute) => (
              <tr
                key={institute.id}
                className="border-b border-gray-200 hover:bg-gray-100"
              >
                <td className="py-3 px-6 text-left whitespace-nowrap">
                  {editingInstitute && editingInstitute.id === institute.id ? (
                    <input
                      type="text"
                      name="name"
                      value={editingInstitute.name}
                      onChange={handleInputChange}
                      className="border rounded px-2 py-1 w-full"
                    />
                  ) : (
                    institute.name
                  )}
                </td>
                <td className="py-3 px-6 text-left">
                  {editingInstitute && editingInstitute.id === institute.id ? (
                    <input
                      type="text"
                      name="location"
                      value={editingInstitute.location}
                      onChange={handleInputChange}
                      className="border rounded px-2 py-1 w-full"
                    />
                  ) : (
                    institute.location
                  )}
                </td>
                <td className="py-3 px-6 text-left">
                  {editingInstitute && editingInstitute.id === institute.id ? (
                    <input
                      type="text"
                      name="type"
                      value={editingInstitute.type}
                      onChange={handleInputChange}
                      className="border rounded px-2 py-1 w-full"
                    />
                  ) : (
                    institute.type
                  )}
                </td>
                <td className="py-3 px-6 text-left">
                  <span
                    className={`py-1 px-3 rounded-full text-xs ${
                      institute.status === "active"
                        ? "bg-green-200 text-green-600"
                        : institute.status === "pending"
                        ? "bg-yellow-200 text-yellow-600"
                        : "bg-red-200 text-red-600"
                    }`}
                  >
                    {institute.status}
                  </span>
                </td>
                <td className="py-3 px-6 text-center">
                  {editingInstitute && editingInstitute.id === institute.id ? (
                    <>
                      <button
                        onClick={handleSave}
                        className="text-green-500 hover:text-green-700 mx-1"
                      >
                        <FaCheck />
                      </button>
                      <button
                        onClick={handleCancel}
                        className="text-red-500 hover:text-red-700 mx-1"
                      >
                        <FaBan />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleEdit(institute)}
                        className="text-blue-500 hover:text-blue-700 mx-1"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() =>
                          handleStatusChange(
                            institute.id,
                            institute.status === "active"
                              ? "suspended"
                              : "active"
                          )
                        }
                        className="text-yellow-500 hover:text-yellow-700 mx-1"
                      >
                        {institute.status === "active" ? (
                          <FaBan />
                        ) : (
                          <FaCheck />
                        )}
                      </button>
                      <button
                        onClick={() => handleDelete(institute.id)}
                        className="text-red-500 hover:text-red-700 mx-1"
                      >
                        <FaTrash />
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {modalShow && (
        <AddInstitute
          error={error}
          handleInput={handleInput}
          handleSubmit={handleSubmit}
          setModalShow={setModalShow}
        />
      )}
    </div>
  );
};

export default ManageInstitutes;
