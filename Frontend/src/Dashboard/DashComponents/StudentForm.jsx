import React, { useEffect } from "react";
import convertDate from "../../utils/convertDate";
import { FaTrash } from "react-icons/fa";
import {
  calculateIBCCEquivalency,
  validateGradeInput,
} from "../../utils/ibccCalculator";

const StudentForm = ({
  studentDetails,
  handleInput,
  handleAcademicInputChange,
  removeAcademicEntry,
  addAcademicEntry,
  handleAttachments,
  handleSubmit,
  setModalShow,
  setPreviewUrl,
  setFileName,
}) => {
  const handleAttachmentClick = (url, name) => {
    setModalShow(true);
    setFileName(name);
    setPreviewUrl(url);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <section>
        <h2 className="text-xl font-semibold mb-4 text-gray-900">
          Personal Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="fullName"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              name="fullName"
              value={studentDetails.personalInformation.fullName}
              onChange={(e) => handleInput("personalInformation", e)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
            />
          </div>
          <div>
            <label
              htmlFor="dateOfBirth"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Date of Birth
            </label>
            <input
              id="dateOfBirth"
              type="date"
              name="dateOfBirth"
              value={convertDate(
                studentDetails.personalInformation.dateOfBirth
              )}
              onChange={(e) => handleInput("personalInformation", e)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
            />
          </div>
          <div>
            <label
              htmlFor="gender"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Gender
            </label>
            <select
              id="gender"
              name="gender"
              value={studentDetails.personalInformation.gender}
              onChange={(e) => handleInput("personalInformation", e)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="nationality"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Nationality
            </label>
            <input
              id="nationality"
              type="text"
              name="nationality"
              value={studentDetails.personalInformation.nationality}
              onChange={(e) => handleInput("personalInformation", e)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
            />
          </div>
          <div>
            <label
              htmlFor="address"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Address
            </label>
            <input
              id="address"
              type="text"
              name="address"
              value={studentDetails.personalInformation.address}
              onChange={(e) => handleInput("personalInformation", e)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
            />
          </div>
          <div>
            <label
              htmlFor="phoneNumber"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Phone Number
            </label>
            <input
              id="phoneNumber"
              type="tel"
              name="phoneNumber"
              value={studentDetails.personalInformation.phoneNumber}
              onChange={(e) => handleInput("personalInformation", e)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={studentDetails.personalInformation.email}
              onChange={(e) => handleInput("personalInformation", e)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
            />
          </div>
          <div>
            <label
              htmlFor="passportNumber"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              CNIC Number
            </label>
            <input
              id="passportNumber"
              type="text"
              name="passportNumber"
              value={studentDetails.personalInformation.passportNumber}
              onChange={(e) => handleInput("personalInformation", e)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
            />
          </div>
        </div>
      </section>

      <hr className="border-t border-gray-300" />

      <section>
        <h2 className="text-xl font-semibold mb-4 text-gray-900">
          Academic Background
        </h2>
        {studentDetails.academicBackground.map((entry, index) => (
          <div
            key={index}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4 relative"
          >
            <div>
              <label
                htmlFor={`schoolName-${index}`}
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                School Name
              </label>
              <input
                id={`schoolName-${index}`}
                type="text"
                value={entry.schoolName}
                onChange={(e) =>
                  handleAcademicInputChange(index, "schoolName", e.target.value)
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
              />
            </div>
            <div>
              <label
                htmlFor={`degree-${index}`}
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Qualification
              </label>
              <select
                id={`degree-${index}`}
                value={entry.degree}
                onChange={(e) =>
                  handleAcademicInputChange(index, "degree", e.target.value)
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
              >
                <option value="">Select Qualification</option>
                <option value="Matriculation">Matriculation</option>
                <option value="Intermediate">Intermediate</option>
                <option value="O Level">O Level</option>
                <option value="A Level">A Level</option>
              </select>
            </div>
            {/* Subject Grades for O/A Level */}
            {(entry.degree === "O Level" || entry.degree === "A Level") && (
              <div className="md:col-span-2">
                <label
                  htmlFor={`subjectGrades-${index}`}
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Subject Grades
                </label>
                <input
                  id={`subjectGrades-${index}`}
                  type="text"
                  placeholder="e.g., 3A, 2B, 1C"
                  value={entry.subjectGrades || ""}
                  onChange={(e) => {
                    const subjectGrades = e.target.value;
                    handleAcademicInputChange(
                      index,
                      "subjectGrades",
                      subjectGrades
                    );

                    // Auto-calculate IBCC equivalency
                    const equivalency = calculateIBCCEquivalency(subjectGrades);
                    if (equivalency !== null) {
                      handleAcademicInputChange(
                        index,
                        "gpa",
                        equivalency.toString()
                      );
                    } else if (subjectGrades === "") {
                      handleAcademicInputChange(index, "gpa", "");
                    }
                  }}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Enter grades like: 3A, 2B, 1C (number of subjects + grade)
                </p>
                {entry.subjectGrades && (
                  <div className="mt-1">
                    {(() => {
                      const validation = validateGradeInput(
                        entry.subjectGrades
                      );
                      return (
                        <p
                          className={`text-xs ${
                            validation.isValid
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          {validation.message}
                        </p>
                      );
                    })()}
                  </div>
                )}
              </div>
            )}

            <div>
              <label
                htmlFor={`gpa-${index}`}
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                {entry.degree === "O Level" || entry.degree === "A Level"
                  ? "IBCC Equivalency %"
                  : "Grade/Percentage"}
              </label>
              <input
                id={`gpa-${index}`}
                type="text"
                value={entry.gpa}
                onChange={(e) =>
                  handleAcademicInputChange(index, "gpa", e.target.value)
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
                readOnly={
                  entry.degree === "O Level" || entry.degree === "A Level"
                }
                placeholder={
                  entry.degree === "O Level" || entry.degree === "A Level"
                    ? "Auto-calculated"
                    : "Enter grade or percentage"
                }
              />
              {(entry.degree === "O Level" || entry.degree === "A Level") && (
                <p className="text-sm text-gray-500 mt-1">
                  Automatically calculated from subject grades
                </p>
              )}
            </div>
            <div>
              <label
                htmlFor={`graduationYear-${index}`}
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Graduation Year
              </label>
              <input
                id={`graduationYear-${index}`}
                type="text"
                value={entry.graduationYear}
                onChange={(e) =>
                  handleAcademicInputChange(
                    index,
                    "graduationYear",
                    e.target.value
                  )
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
              />
            </div>
            <button
              type="button"
              onClick={() => removeAcademicEntry(index)}
              className={`${
                index === 0
                  ? "hidden"
                  : "absolute top-2 -right-8 p-1 text-red-600 hover:text-red-800"
              }`}
              aria-label="Delete academic entry"
            >
              <FaTrash />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={addAcademicEntry}
          className="px-4 py-2 bg-secondaryColor hover:bg-primaryColor text-white rounded"
        >
          Add Academic Entry
        </button>
      </section>

      <hr className="border-t border-gray-300" />

      <section>
        <h2 className="text-xl font-semibold mb-4 text-gray-900">
          Program of Interest
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="degreeLevel"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Degree Level
            </label>
            <select
              id="degreeLevel"
              name="degreeLevel"
              value={studentDetails.programOfInterest.degreeLevel}
              onChange={(e) => handleInput("programOfInterest", e)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
            >
              <option value="">Select Degree Level</option>
              <option value="Bachelor's">Bachelor's</option>
              <option value="Master's">Master's</option>
              <option value="Doctorate">Doctorate</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="major"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Major
            </label>
            <input
              id="major"
              type="text"
              name="major"
              value={studentDetails.programOfInterest.major}
              onChange={(e) => handleInput("programOfInterest", e)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
            />
          </div>
          <div>
            <label
              htmlFor="startDate"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Start Date
            </label>
            <select
              id="startDate"
              name="startDate"
              value={studentDetails.programOfInterest.startDate}
              onChange={(e) => handleInput("programOfInterest", e)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
            >
              <option value="">Select Start Date</option>
              <option value={`${new Date().getFullYear()}-Fall`}>
                {`${new Date().getFullYear()} Fall`}
              </option>
              <option value={`${new Date().getFullYear()}-Spring`}>
                {`${new Date().getFullYear()} Spring`}
              </option>
              <option value={`${new Date().getFullYear() + 1}-Fall`}>
                {`${new Date().getFullYear() + 1} Fall`}
              </option>
              <option value={`${new Date().getFullYear() + 1}-Spring`}>
                {`${new Date().getFullYear() + 1} Spring`}
              </option>
            </select>
          </div>
          <div>
            <label
              htmlFor="campus"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Campus
            </label>
            <input
              id="campus"
              type="text"
              name="campus"
              value={studentDetails.programOfInterest.campus}
              onChange={(e) => handleInput("programOfInterest", e)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
            />
          </div>
          <div>
            <label
              htmlFor="studyMode"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Study Mode
            </label>
            <select
              id="studyMode"
              name="studyMode"
              value={studentDetails.programOfInterest.studyMode}
              onChange={(e) => handleInput("programOfInterest", e)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
            >
              <option value="">Select Study Mode</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
            </select>
          </div>
        </div>
      </section>

      <hr className="border-t border-gray-300" />

      <section>
        <h2 className="text-xl font-semibold mb-4 text-gray-900">
          Attachments
        </h2>
        <div className="space-y-2">
          {studentDetails.attachments.map((attachment, index) => (
            <li
              key={index}
              className="cursor-pointer text-blue-500 list-none"
              onClick={() =>
                handleAttachmentClick(attachment.filePath, attachment.fileName)
              }
            >
              {attachment.fileName}
            </li>
          ))}
        </div>
        <label
          htmlFor="fileAttachments"
          className="block text-sm font-medium text-gray-700 mt-4 mb-1"
        >
          Upload Files
        </label>
        <input
          id="fileAttachments"
          type="file"
          onChange={handleAttachments}
          className="mt-1"
          accept="image/*,application/pdf"
          multiple
        />
      </section>

      <button
        type="submit"
        className="w-full bg-secondaryColor text-white py-2 px-4 rounded-md hover:bg-primaryColor transition duration-300 focus:outline-none focus:ring-2 focus:ring-primaryColor focus:ring-opacity-50"
      >
        Submit
      </button>
    </form>
  );
};

export default StudentForm;
