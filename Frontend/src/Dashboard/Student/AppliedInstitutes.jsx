import React, { useEffect, useState } from "react";
import api from "../../utils/api";
import { Bounce, toast, ToastContainer } from "react-toastify";
import convertDate from "../../utils/convertDate";

const AppliedInstitutes = () => {
  const [institutes, setInstitutes] = useState([]);

  useEffect(() => {
    getInstitutesListing();
  }, []);

  const getInstitutesListing = async () => {
    try {
      const response = await api.get("/student/applied-institutes");
      setInstitutes(response.data);
    } catch (error) {
      toast.error("Failed to get data!");
    }
  };

  if (institutes.length === 0) {
    return (
      <div className="flex justify-center items-center w-full h-screen text-2xl font-bold">
        You haven't applied to any institute yet!
      </div>
    );
  }
  return (
    <div className="container mx-auto p-8">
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
      <h1 className="text-2xl font-bold mb-4">Applied Institutes</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-300">
          <thead>
            <tr className="bg-gray-200 text-gray-900 uppercase text-sm leading-normal">
              <th className="py-3 px-6 text-center border border-gray-300">
                Institute Name
              </th>
              <th className="py-3 px-6 text-center border border-gray-300">
                Program Applied
              </th>
              <th className="py-3 px-6 text-center border border-gray-300">
                Submission Date
              </th>
              <th className="py-3 px-6 text-center border border-gray-300">
                Status
              </th>
              <th className="py-3 px-6 text-center border border-gray-300">
                Comments
              </th>
            </tr>
          </thead>
          <tbody className="text-gray-700 text-sm font-light">
            {institutes.map((institute, index) => (
              <tr
                key={index}
                className="border-b border-gray-300 hover:bg-gray-100"
              >
                <td className="py-3 px-6 text-center whitespace-nowrap border border-gray-300">
                  {institute.instituteName}
                </td>
                <td className="py-3 px-6 text-center border border-gray-300">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                    {institute.selectedProgram || "Not specified"}
                  </span>
                </td>
                <td className="py-3 px-6 text-center border border-gray-300">
                  {convertDate(institute.submissionDate)}
                </td>
                <td className="py-3 px-6 text-center border border-gray-300">
                  <span
                    className={`py-1 px-3 rounded-full text-xs ${
                      institute.status === "active"
                        ? "bg-green-200 text-green-600"
                        : institute.status === "pending"
                        ? "bg-yellow-200 text-yellow-600"
                        : "bg-red-200 text-red-600"
                    }`}
                  >
                    {institute.status.replace(/\b\w/g, (l) => l.toUpperCase())}
                  </span>
                </td>
                <td className="py-3 px-6 text-center whitespace-normal break-words border border-gray-300">
                  {institute.comments === " " || !institute.comments
                    ? "N/A"
                    : institute.comments}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AppliedInstitutes;
