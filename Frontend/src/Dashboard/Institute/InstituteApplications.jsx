import React, { useEffect, useState } from "react";
import {
  FaSearch,
  FaCheckCircle,
  FaTimesCircle,
  FaEye,
  FaCalendarAlt,
  FaComment,
} from "react-icons/fa";
import { ToastContainer, toast, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import api from "../../utils/api";
import convertDate from "../../utils/convertDate";
import SelectedStudentModal from "../DashComponents/SelectedStudentModal";
import CommentStudentModal from "../DashComponents/CommentStudentModal";

const Institutestudents = () => {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStudent, setSelectedstudent] = useState(null);
  const [comment, setComment] = useState("");
  const [commentModalShow, setCommentModalShow] = useState(false);
  const [studentDetailModalShow, setStudentDetailModalShow] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const response = await api.get("/institute/applications");
    const data = response.data;
    setStudents(data);
  };

  const filteredStudents = students.filter(
    (student) =>
      student.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.studentEmail.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleStatusChange = async (applicationId, newStatus, commentSent) => {
    try {
      console.log(comment);

      const response = await api.put(
        `/institute/applications/${applicationId}`,
        {
          status: newStatus,
          comments: comment || " ",
        }
      );
      console.log(response);

      toast.success(commentSent || "Application status updated successfully!");
      closeModal();
      setComment("");
      fetchData();
    } catch (error) {
      console.log(error);
      toast.error("Failed to update status!");
    }
  };

  const handleCommentClick = (student) => {
    setSelectedstudent(student);
    setComment(student.comments || "");
    setCommentModalShow(true);
  };

  const handleViewDetails = (student) => {
    setSelectedstudent(student);
    setStudentDetailModalShow(true);
  };

  const closeModal = () => {
    setStudentDetailModalShow(false);
    setCommentModalShow(false);
    setSelectedstudent(null);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />{" "}
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Manage Students</h1>
      <div className="mb-6 relative">
        <input
          type="text"
          placeholder="Search students by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-3 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 shadow-sm"
        />
        <FaSearch className="absolute left-4 top-3.5 text-gray-400" />
      </div>
      <div className="bg-white rounded-lg shadow-lg overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="bg-gray-200 text-gray-700 uppercase text-sm leading-normal">
              <th className="py-3 px-6 text-center">Student Name</th>
              <th className="py-3 px-6 text-center">Student Email</th>
              <th className="py-3 px-6 text-center">Applied Program</th>
              <th className="py-3 px-6 text-center">Status</th>
              <th className="py-3 px-6 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm">
            {filteredStudents.map((student) => (
              <tr
                key={student.id}
                className="border-b border-gray-200 hover:bg-gray-100"
              >
                <td className="py-3 px-6 text-center whitespace-nowrap">
                  <span>{student.studentName}</span>
                </td>
                <td className="py-3 px-6 text-center">
                  {student.studentEmail}
                </td>
                <td className="py-3 px-6 text-center">
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    {student.selectedProgram || "Not specified"}
                  </span>
                </td>
                {/* <td className="py-3 px-6 text-center">
                  <div className="flex items-center">
                    <FaCalendarAlt className="mr-2 text-gray-500" />
                    {convertDate(
                      student.applicationForm.programOfInterest.startDate
                    )}
                  </div>
                </td> */}
                <td className="py-3 px-6 text-center">
                  <span
                    className={`py-1 px-3 rounded-full text-sm font-bold ${
                      student.status === "accepted"
                        ? "bg-green-200 text-green-600"
                        : student.status === "pending"
                        ? "bg-yellow-200 text-yellow-600"
                        : "bg-red-200 text-red-600"
                    }`}
                  >
                    {student.status.replace(/\b\w/g, (l) => l.toUpperCase())}
                  </span>
                </td>
                <td className="py-3 px-6 flex justify-center items-center">
                  <button
                    onClick={() => handleViewDetails(student)}
                    className="text-blue-500 hover:text-blue-700 mx-1 text-base"
                  >
                    <FaEye />
                  </button>
                  {/* {student.status === "pending" && (
                    <>
                      <button
                        onClick={() =>
                          handleStatusChange(student.id, "accepted")
                        }
                        className="text-green-500 hover:text-green-700 mx-1 text-base"
                      >
                        <FaCheckCircle />
                      </button>
                      <button
                        onClick={() =>
                          handleStatusChange(student.id, "rejected")
                        }
                        className="text-red-500 hover:text-red-700 mx-1 text-base"
                      >
                        <FaTimesCircle />
                      </button>
                    </>
                  )} */}
                  <>
                    <button
                      onClick={() => handleStatusChange(student.id, "accepted")}
                      className="text-green-500 hover:text-green-700 mx-1 text-base"
                    >
                      <FaCheckCircle />
                    </button>
                    <button
                      onClick={() => handleStatusChange(student.id, "rejected")}
                      className="text-red-500 hover:text-red-700 mx-1 text-base"
                    >
                      <FaTimesCircle />
                    </button>
                  </>

                  <button
                    onClick={() => handleCommentClick(student)}
                    className="text-gray-600 hover:text-gray-800 mx-1 text-base"
                  >
                    <FaComment />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {studentDetailModalShow && (
        <SelectedStudentModal
          selectedStudent={selectedStudent}
          closeModal={closeModal}
        />
      )}
      {commentModalShow && (
        <CommentStudentModal
          selectedStudent={selectedStudent}
          closeModal={closeModal}
          comment={comment}
          setComment={setComment}
          handleStatusChange={handleStatusChange}
        />
      )}
    </div>
  );
};

export default Institutestudents;
