import React, { useEffect, useRef } from "react";
import { FaXmark } from "react-icons/fa6";

const SelectedStudentModal = ({ selectedStudent, closeModal }) => {
  const { applicationForm, studentName, studentEmail, status, comments } =
    selectedStudent;

  const modalRef = useRef(null);
  console.log(selectedStudent);

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  function handleClickOutside(event) {
    if (modalRef.current && !modalRef.current.contains(event.target)) {
      closeModal();
    }
  }

  const isPdf = (fileName) => {
    return fileName.endsWith(".pdf");
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div
        ref={modalRef}
        className="bg-white p-8 rounded-lg shadow-lg w-full sm:w-3/4 md:w-2/3 max-w-2xl relative h-[600px] overflow-y-auto text-gray-600"
      >
        <button
          onClick={closeModal}
          className="absolute top-6 right-6 text-gray-500 hover:text-gray-700"
        >
          <FaXmark className="text-3xl" />
        </button>

        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          Student Details
        </h2>

        <div className="space-y-4 mb-6">
          <p>
            <strong>Name:</strong> {studentName}
          </p>
          <p>
            <strong>Email:</strong> {studentEmail}
          </p>
          <p>
            <strong>Status:</strong>{" "}
            <span
              className={`font-bold ${
                status === "accepted"
                  ? "text-green-600"
                  : status === "pending"
                  ? "text-yellow-600"
                  : "text-red-600"
              }`}
            >
              {status.replace(/\b\w/g, (l) => l.toUpperCase())}
            </span>
          </p>
          <p>
            <strong>Comments:</strong>{" "}
            <span
              className={`${
                comments && comments?.trim().length > 0
                  ? "bg-yellow-200 text-yellow-800 p-2 rounded-md font-semibold"
                  : "text-gray-500 italic"
              }`}
            >
              {comments?.trim().length > 0 ? comments : "No comments provided"}
            </span>
          </p>
        </div>

        {/* Application Form Details */}
        <h3 className="text-xl font-semibold mb-4 text-gray-700">
          Application Form:
        </h3>
        <div className="space-y-2 mb-6">
          <p>
            <strong>Full Name:</strong>{" "}
            {applicationForm.personalInformation.fullName}
          </p>
          <p>
            <strong>Date of Birth:</strong>{" "}
            {new Date(
              applicationForm.personalInformation.dateOfBirth
            ).toLocaleDateString()}
          </p>
          <p>
            <strong>Gender:</strong>{" "}
            {applicationForm.personalInformation.gender}
          </p>
          <p>
            <strong>Nationality:</strong>{" "}
            {applicationForm.personalInformation.nationality}
          </p>
          <p>
            <strong>Address:</strong>{" "}
            {applicationForm.personalInformation.address}
          </p>
          <p>
            <strong>Phone Number:</strong>{" "}
            {applicationForm.personalInformation.phoneNumber}
          </p>
          <p>
            <strong>Email:</strong> {applicationForm.personalInformation.email}
          </p>
          <p>
            <strong>Passport Number:</strong>{" "}
            {applicationForm.personalInformation.passportNumber}
          </p>
        </div>

        {/* Program of Interest */}
        <h3 className="text-xl font-semibold mb-4 text-gray-700">
          Program of Interest:
        </h3>
        <div className="space-y-2 mb-6">
          <p>
            <strong>Degree Level:</strong>{" "}
            {applicationForm.programOfInterest.degreeLevel}
          </p>
          <p>
            <strong>Major:</strong> {applicationForm.programOfInterest.major}
          </p>
          <p>
            <strong>Start Date:</strong>{" "}
            {applicationForm.programOfInterest.startDate}
          </p>
          <p>
            <strong>Campus:</strong> {applicationForm.programOfInterest.campus}
          </p>
          <p>
            <strong>Study Mode:</strong>{" "}
            {applicationForm.programOfInterest.studyMode}
          </p>
        </div>

        {/* Academic Background */}
        <h3 className="text-xl font-semibold mb-4 text-gray-700">
          Academic Background:
        </h3>
        <div className="space-y-4 mb-6">
          {applicationForm.academicBackground.map((academic, index) => (
            <div key={index} className="space-y-1 p-3 rounded">
              <p>
                <strong>School Name:</strong> {academic.schoolName}
              </p>
              <p>
                <strong>Qualification:</strong> {academic.degree}
              </p>
              {academic.subjectGrades &&
                (academic.degree === "O Level" ||
                  academic.degree === "A Level") && (
                  <p>
                    <strong>Subject Grades:</strong> {academic.subjectGrades}
                  </p>
                )}
              <p>
                <strong>
                  {academic.degree === "O Level" ||
                  academic.degree === "A Level"
                    ? "IBCC Equivalency:"
                    : "Grade/Result:"}
                </strong>{" "}
                {academic.gpa}
                {academic.degree === "O Level" || academic.degree === "A Level"
                  ? "%"
                  : ""}
              </p>
              <p>
                <strong>Year:</strong> {academic.graduationYear}
              </p>
            </div>
          ))}
        </div>

        {/* Attachments */}
        <h3 className="text-xl font-semibold mb-4 text-gray-700">
          Attachments:
        </h3>
        <div className="space-y-2">
          {applicationForm.attachments.length > 0 ? (
            applicationForm.attachments.map((attachment, index) => {
              return isPdf(attachment.filePath) ? (
                <div key={index} className="mb-4">
                  <iframe
                    src={
                      attachment.filePath.startsWith("uploads")
                        ? `${import.meta.env.VITE_API_URL}/${
                            attachment.filePath
                          }#toolbar=0&navpanes=0&scrollbar=0&view=FitH`
                        : attachment.filePath +
                          "#toolbar=0&navpanes=0&scrollbar=0&view=FitH"
                    }
                    className="w-full h-[400px] border border-gray-300"
                  ></iframe>
                </div>
              ) : (
                <div key={index} className="mb-4">
                  <img
                    src={`${
                      import.meta.env.VITE_API_URL
                    }/${attachment.filePath.replace(/\\/g, "/")}`}
                    alt={attachment.fileName}
                    className="w-full h-auto rounded-md shadow-md"
                  />
                </div>
              );
            })
          ) : (
            <p>No attachments available.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SelectedStudentModal;
