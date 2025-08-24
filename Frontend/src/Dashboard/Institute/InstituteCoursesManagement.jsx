import React, { useState } from "react";
import {
  FaSearch,
  FaEdit,
  FaTrash,
  FaPlus,
  FaSave,
  FaTimes,
  FaBook,
} from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const initialCourses = [
  {
    id: 1,
    name: "Introduction to Computer Science",
    code: "CS101",
    credits: 3,
    duration: "4 months",
    level: "Beginner",
  },
  {
    id: 2,
    name: "Data Structures and Algorithms",
    code: "CS201",
    credits: 4,
    duration: "4 months",
    level: "Intermediate",
  },
  {
    id: 3,
    name: "Database Management Systems",
    code: "CS301",
    credits: 3,
    duration: "3 months",
    level: "Intermediate",
  },
  {
    id: 4,
    name: "Web Development",
    code: "CS401",
    credits: 4,
    duration: "5 months",
    level: "Advanced",
  },
  {
    id: 5,
    name: "Artificial Intelligence",
    code: "CS501",
    credits: 4,
    duration: "4 months",
    level: "Advanced",
  },
];

const InstituteCoursesManagement = () => {
  const [courses, setCourses] = useState(initialCourses);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingCourse, setEditingCourse] = useState(null);
  const [newCourse, setNewCourse] = useState({
    name: "",
    code: "",
    credits: "",
    duration: "",
    level: "",
  });
  const [isAddingCourse, setIsAddingCourse] = useState(false);

  const filteredCourses = courses.filter(
    (course) =>
      course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEdit = (course) => {
    setEditingCourse({ ...course });
  };

  const handleSave = () => {
    setCourses(
      courses.map((course) =>
        course.id === editingCourse.id ? editingCourse : course
      )
    );
    setEditingCourse(null);
    toast.success("Course updated successfully!");
  };

  const handleCancel = () => {
    setEditingCourse(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      setCourses(courses.filter((course) => course.id !== id));
      toast.success("Course deleted successfully!");
    }
  };

  const handleInputChange = (e, isEditing = false) => {
    const { name, value } = e.target;
    if (isEditing) {
      setEditingCourse((prev) => ({ ...prev, [name]: value }));
    } else {
      setNewCourse((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleAddCourse = () => {
    if (Object.values(newCourse).some((value) => value === "")) {
      toast.error("Please fill in all fields");
      return;
    }
    const newId = Math.max(...courses.map((c) => c.id)) + 1;
    setCourses([...courses, { ...newCourse, id: newId }]);
    setNewCourse({ name: "", code: "", credits: "", duration: "", level: "" });
    setIsAddingCourse(false);
    toast.success("New course added successfully!");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Manage Offered Courses
      </h1>
      <div className="mb-6 flex justify-between items-center">
        <div className="relative w-64">
          <input
            type="text"
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <FaSearch className="absolute left-3 top-3 text-gray-400" />
        </div>
        <button
          onClick={() => setIsAddingCourse(true)}
          className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition duration-300 flex items-center"
        >
          <FaPlus className="mr-2" /> Add New Course
        </button>
      </div>
      <div className="bg-white rounded-lg shadow-lg overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="bg-gray-200 text-gray-700 uppercase text-sm leading-normal">
              <th className="py-3 px-6 text-left">Course Name</th>
              <th className="py-3 px-6 text-left">Code</th>
              <th className="py-3 px-6 text-left">Credits</th>
              <th className="py-3 px-6 text-left">Duration</th>
              <th className="py-3 px-6 text-left">Level</th>
              <th className="py-3 px-6 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm font-light">
            {isAddingCourse && (
              <tr className="border-b border-gray-200">
                <td className="py-3 px-6">
                  <input
                    type="text"
                    name="name"
                    value={newCourse.name}
                    onChange={handleInputChange}
                    placeholder="Course Name"
                    className="w-full p-2 border rounded"
                  />
                </td>
                <td className="py-3 px-6">
                  <input
                    type="text"
                    name="code"
                    value={newCourse.code}
                    onChange={handleInputChange}
                    placeholder="Course Code"
                    className="w-full p-2 border rounded"
                  />
                </td>
                <td className="py-3 px-6">
                  <input
                    type="number"
                    name="credits"
                    value={newCourse.credits}
                    onChange={handleInputChange}
                    placeholder="Credits"
                    className="w-full p-2 border rounded"
                  />
                </td>
                <td className="py-3 px-6">
                  <input
                    type="text"
                    name="duration"
                    value={newCourse.duration}
                    onChange={handleInputChange}
                    placeholder="Duration"
                    className="w-full p-2 border rounded"
                  />
                </td>
                <td className="py-3 px-6">
                  <select
                    name="level"
                    value={newCourse.level}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded"
                  >
                    <option value="">Select Level</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </td>
                <td className="py-3 px-6 flex justify-center items-center">
                  <button
                    onClick={handleAddCourse}
                    className="text-green-500 hover:text-green-700 mr-4"
                  >
                    <FaSave className="inline-block mr-1" /> Save
                  </button>
                  <button
                    onClick={() => setIsAddingCourse(false)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <FaTimes className="inline-block mr-1" /> Cancel
                  </button>
                </td>
              </tr>
            )}
            {filteredCourses.map((course) => (
              <tr
                key={course.id}
                className="border-b border-gray-200 hover:bg-gray-100 transition duration-300"
              >
                <td className="py-3 px-6 text-left whitespace-nowrap">
                  {editingCourse && editingCourse.id === course.id ? (
                    <input
                      type="text"
                      name="name"
                      value={editingCourse.name}
                      onChange={(e) => handleInputChange(e, true)}
                      className="w-full p-2 border rounded"
                    />
                  ) : (
                    <div className="flex items-center">
                      <FaBook className="mr-2 text-blue-500" />
                      <span className="font-medium">{course.name}</span>
                    </div>
                  )}
                </td>
                <td className="py-3 px-6 text-left">
                  {editingCourse && editingCourse.id === course.id ? (
                    <input
                      type="text"
                      name="code"
                      value={editingCourse.code}
                      onChange={(e) => handleInputChange(e, true)}
                      className="w-full p-2 border rounded"
                    />
                  ) : (
                    course.code
                  )}
                </td>
                <td className="py-3 px-6 text-left">
                  {editingCourse && editingCourse.id === course.id ? (
                    <input
                      type="number"
                      name="credits"
                      value={editingCourse.credits}
                      onChange={(e) => handleInputChange(e, true)}
                      className="w-full p-2 border rounded"
                    />
                  ) : (
                    course.credits
                  )}
                </td>
                <td className="py-3 px-6 text-left">
                  {editingCourse && editingCourse.id === course.id ? (
                    <input
                      type="text"
                      name="duration"
                      value={editingCourse.duration}
                      onChange={(e) => handleInputChange(e, true)}
                      className="w-full p-2 border rounded"
                    />
                  ) : (
                    course.duration
                  )}
                </td>
                <td className="py-3 px-6 text-left">
                  {editingCourse && editingCourse.id === course.id ? (
                    <select
                      name="level"
                      value={editingCourse.level}
                      onChange={(e) => handleInputChange(e, true)}
                      className="w-full p-2 border rounded"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  ) : (
                    course.level
                  )}
                </td>
                <td className="py-3 px-6 flex justify-center items-center">
                  {editingCourse && editingCourse.id === course.id ? (
                    <>
                      <button
                        onClick={handleSave}
                        className="text-green-500 hover:text-green-700 mr-4"
                      >
                        <FaSave className="inline-block mr-1" /> Save
                      </button>
                      <button
                        onClick={handleCancel}
                        className="text-red-500 hover:text-red-700"
                      >
                        <FaTimes className="inline-block mr-1" /> Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleEdit(course)}
                        className="text-blue-500 hover:text-blue-700 mr-4"
                      >
                        <FaEdit className="inline-block mr-1" /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(course.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <FaTrash className="inline-block mr-1" /> Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InstituteCoursesManagement;
