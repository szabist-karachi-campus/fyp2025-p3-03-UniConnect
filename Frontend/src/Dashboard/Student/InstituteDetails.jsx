import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../../utils/api";
import { Bounce, toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import PlaceholderImage from "../../assets/placeholder-image.jpg";
import convertDate from "../../utils/convertDate";
import {
  FaMapMarkerAlt,
  FaPhone,
  FaGlobe,
  FaCalendarAlt,
  FaGraduationCap,
  FaAward,
} from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";

const InstituteDetails = () => {
  const { instituteId } = useParams();
  const [institute, setInstitute] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedProgram, setSelectedProgram] = useState("");
  const [showApplicationModal, setShowApplicationModal] = useState(false);

  useEffect(() => {
    getInstituteDetails();
  }, []);

  const getInstituteDetails = async () => {
    try {
      setLoading(true);
      const response = await api.get(
        `/student/instituteprofile/${instituteId}`
      );
      setInstitute(response.data);
    } catch (error) {
      toast.error("Failed to fetch institute details. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleApplyClick = () => {
    if (institute.programs && institute.programs.length > 0) {
      setShowApplicationModal(true);
    } else {
      toast.error("No programs available for this institute");
    }
  };

  const applyToProgram = async () => {
    if (!selectedProgram) {
      toast.error("Please select a program");
      return;
    }

    try {
      const response = await api.post("/student/apply", {
        instituteId,
        selectedProgram,
      });
      toast.success(response.message);
      setShowApplicationModal(false);
      setSelectedProgram("");
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        "Failed to apply! Please try again later!";
      toast.error(errorMessage);
    }
  };

  const getImageUrl = (path) => {
    if (!path) return PlaceholderImage;
    return `${import.meta.env.VITE_API_URL}/${path.replace(/\\/g, "/")}`;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center w-full h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!institute) {
    return (
      <div className="flex justify-center items-center w-full h-screen text-2xl font-bold text-red-500">
        Institute not found
      </div>
    );
  }

  return (
    <div className="min-h-screen">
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
        transition={Bounce}
      />

      {/* Hero Section */}
      <div className="relative h-96 bg-gradient-to-r from-gray-800 to-gray-900">
        <img
          src={getImageUrl(institute.info.profilePicture) || "/placeholder.svg"}
          alt={institute.name}
          className="w-full h-full object-contain opacity-50"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-white">
          <h1 className="text-5xl font-bold mb-4 text-center">
            {institute.name}
          </h1>
          <p className="text-xl max-w-2xl text-center px-4">
            {institute.description}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Institute Info */}
          <div className="bg-white rounded-lg shadow-lg p-6 transform transition duration-500 hover:scale-105">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Institute Information
            </h2>
            <div className="space-y-4">
              <div className="flex items-center">
                <MdOutlineEmail className="text-blue-500 mr-2" />
                <p className="text-gray-700">{institute.email}</p>
              </div>
              <div className="flex items-center">
                <FaMapMarkerAlt className="text-blue-500 mr-2" />
                <p className="text-gray-700">
                  {institute.info.address}, {institute.info.city}
                </p>
              </div>
              <div className="flex items-center">
                <FaPhone className="text-blue-500 mr-2" />
                <p className="text-gray-700">{institute.info.phoneNumber}</p>
              </div>
              <div className="flex items-center">
                <FaGlobe className="text-blue-500 mr-2" />
                <a
                  href={institute.info.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  {institute.info.link}
                </a>
              </div>
              <div className="flex items-center">
                <FaCalendarAlt className="text-blue-500 mr-2" />
                <p className="text-gray-700">
                  Application Deadline:{" "}
                  {convertDate(institute.info.applicationDeadline)}
                </p>
              </div>
            </div>
          </div>

          {/* Programs Offered */}
          <div className="bg-white rounded-lg shadow-lg p-6 transform transition duration-500 hover:scale-105">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Programs Offered ({institute.programs?.length || 0})
            </h2>
            <div className="space-y-4">
              {institute.programs?.map((program, index) => (
                <div
                  key={index}
                  className="border-l-4 border-blue-500 pl-4 py-2  rounded-r"
                >
                  <div className="flex items-center mb-2">
                    <FaGraduationCap className="text-blue-500 mr-2" />
                    <h3 className="font-semibold text-gray-800">
                      {program.programName}
                    </h3>
                  </div>
                  {program.description && (
                    <p className="text-sm text-gray-600 mb-2">
                      {program.description}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-2 text-xs">
                    {program.fees && (
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
                        Fees: ${program.fees}
                      </span>
                    )}
                    {program.financialAidAvailable && (
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        Financial Aid Available
                      </span>
                    )}
                  </div>
                </div>
              ))}
              {(!institute.programs || institute.programs.length === 0) && (
                <p className="text-gray-500 text-center py-4">
                  No programs listed
                </p>
              )}
            </div>
          </div>

          {/* Scholarships */}
          <div className="bg-white rounded-lg shadow-lg p-6 transform transition duration-500 hover:scale-105">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Scholarships Available ({institute.scholarships?.length || 0})
            </h2>
            <div className="space-y-4">
              {institute.scholarships?.map((scholarship, index) => (
                <div
                  key={index}
                  className="border-l-4 border-yellow-500 pl-4 py-2 bg-yellow-50 rounded-r"
                >
                  <div className="flex items-center mb-2">
                    <FaAward className="text-yellow-500 mr-2" />
                    <h3 className="font-semibold text-gray-800">
                      {scholarship.name}
                    </h3>
                  </div>
                  {scholarship.description && (
                    <p className="text-sm text-gray-600 mb-2">
                      {scholarship.description}
                    </p>
                  )}
                  {scholarship.eligibilityCriteria && (
                    <p className="text-xs text-gray-500">
                      <strong>Eligibility:</strong>{" "}
                      {scholarship.eligibilityCriteria}
                    </p>
                  )}
                  {scholarship.scholarshipDeadline && (
                    <p className="text-xs text-red-600 mt-1">
                      <strong>Deadline:</strong>{" "}
                      {new Date(
                        scholarship.scholarshipDeadline
                      ).toLocaleDateString()}
                    </p>
                  )}
                </div>
              ))}
              {(!institute.scholarships ||
                institute.scholarships.length === 0) && (
                <p className="text-gray-500 text-center py-4">
                  No scholarships available
                </p>
              )}
            </div>
          </div>

          {/* Apply Now */}
          <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col justify-center items-center transform transition duration-500 hover:scale-105">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Ready to Apply?
            </h2>
            <p className="text-gray-600 mb-6 text-center">
              Take the next step towards your future. Apply now to{" "}
              {institute.name}!
            </p>
            <button
              onClick={handleApplyClick}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-full transition duration-300 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
            >
              Apply Now
            </button>
          </div>
        </div>
      </div>

      {/* Program Selection Modal */}
      {showApplicationModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h3 className="text-2xl font-bold mb-6 text-center text-gray-800">
              Select Program to Apply
            </h3>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Choose a program offered by {institute.name}:
              </label>
              <select
                value={selectedProgram}
                onChange={(e) => setSelectedProgram(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">-- Select a Program --</option>
                {institute.programs?.map((program, index) => (
                  <option key={index} value={program.programName}>
                    {program.programName}
                    {program.fees && ` - $${program.fees}`}
                  </option>
                ))}
              </select>
            </div>

            {selectedProgram && (
              <div className="mb-6 p-4 border border-yellow-300 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-2">
                  Program Details:
                </h4>
                {institute.programs?.find(
                  (p) => p.programName === selectedProgram
                ) && (
                  <div className="text-sm text-gray-600">
                    <p>
                      <strong>Program:</strong> {selectedProgram}
                    </p>
                    <p>
                      <strong>Fees:</strong> $
                      {institute.programs.find(
                        (p) => p.programName === selectedProgram
                      ).fees || "Not specified"}
                    </p>
                    <p>
                      <strong>Description:</strong>{" "}
                      {institute.programs.find(
                        (p) => p.programName === selectedProgram
                      ).description || "No description available"}
                    </p>
                    <p>
                      <strong>Financial Aid:</strong>{" "}
                      {institute.programs.find(
                        (p) => p.programName === selectedProgram
                      ).financialAidAvailable
                        ? "Available"
                        : "Not Available"}
                    </p>
                  </div>
                )}
              </div>
            )}

            <div className="flex space-x-4">
              <button
                onClick={() => {
                  setShowApplicationModal(false);
                  setSelectedProgram("");
                }}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition duration-200"
              >
                Cancel
              </button>
              <button
                onClick={applyToProgram}
                disabled={!selectedProgram}
                className={`flex-1 px-4 py-2 rounded-lg transition duration-200 ${
                  selectedProgram
                    ? "bg-blue-500 hover:bg-blue-600 text-white"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                Apply to Program
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InstituteDetails;
