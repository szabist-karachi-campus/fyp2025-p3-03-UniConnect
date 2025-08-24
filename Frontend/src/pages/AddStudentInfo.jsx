import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Bounce, toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import logo from "../assets/UniConnect-logo.png";
import api from "../utils/api";
import { useAuth } from "../context/AuthContext";
import StudentForm from "../Dashboard/DashComponents/StudentForm";
import AttachmentModal from "../Dashboard/DashComponents/AttachmentModal";

const AddStudentInfo = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [modalShow, setModalShow] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [fileName, setFileName] = useState("");
  const [studentDetails, setStudentDetails] = useState({
    personalInformation: {
      fullName: JSON.parse(localStorage.getItem("username")),
      dateOfBirth: "",
      gender: "",
      nationality: "",
      address: "",
      phoneNumber: "",
      email: JSON.parse(localStorage.getItem("email")),
      passportNumber: "",
    },
    academicBackground: [
      {
        schoolName: "",
        degree: "",
        gpa: "",
        graduationYear: "",
      },
    ],
    programOfInterest: {
      degreeLevel: "",
      major: "",
      startDate: "",
      campus: "",
      studyMode: "",
    },
    attachments: [],
  });

  useEffect(() => {
    if (!loading && (!user || !user.id)) {
      navigate("/signup");
    }
  }, [loading, user, navigate]);

  const handleInput = (section, event) => {
    const { name, value } = event.target;
    setStudentDetails((prevDetails) => ({
      ...prevDetails,
      [section]: {
        ...prevDetails[section],
        [name]: value,
      },
    }));
  };

  const handleAcademicInputChange = (index, field, value) => {
    setStudentDetails((prevDetails) => {
      const updatedBackground = prevDetails.academicBackground.map((entry, i) =>
        i === index ? { ...entry, [field]: value } : entry
      );
      return { ...prevDetails, academicBackground: updatedBackground };
    });
  };

  const addAcademicEntry = () => {
    setStudentDetails((prevDetails) => ({
      ...prevDetails,
      academicBackground: [
        ...prevDetails.academicBackground,
        { schoolName: "", degree: "", gpa: "", graduationYear: "" },
      ],
    }));
  };

  const removeAcademicEntry = (index) => {
    setStudentDetails((prevDetails) => ({
      ...prevDetails,
      academicBackground: prevDetails.academicBackground.filter(
        (_, i) => i !== index
      ),
    }));
  };

  const handleAttachments = (event) => {
    console.log(event);

    const files = Array.from(event.target.files).map((file) => ({
      fileName: file.name,
      filePath: URL.createObjectURL(file),
      file,
    }));

    setStudentDetails((prevDetails) => ({
      ...prevDetails,
      attachments: [...prevDetails.attachments, ...files],
    }));
  };

  const handleRemoveAttachment = (index) => {
    setStudentDetails((prevDetails) => ({
      ...prevDetails,
      attachments: prevDetails.attachments.filter((_, i) => i !== index),
    }));
  };

  const validateForm = () => {
    if (
      Object.values(studentDetails.personalInformation).some(
        (field) => field === ""
      ) ||
      Object.values(studentDetails.academicBackground[0]).some(
        (field) => field === ""
      ) ||
      Object.values(studentDetails.programOfInterest).some(
        (field) => field === ""
      )
    ) {
      toast.error("Please fill all the fields and upload a photo.");
      return false;
    }

    if (studentDetails.attachments.length === 0) {
      toast.error("Please upload at least one attachment.");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(studentDetails.personalInformation.email)) {
      toast.error("Please enter a valid email address.");
      return false;
    }

    const phoneRegex = /^0[0-9]{9,14}$/;
    if (!phoneRegex.test(studentDetails.personalInformation.phoneNumber)) {
      toast.error("Please enter a valid phone number.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (validateForm()) {
      try {
        const formData = new FormData();
        formData.append(
          "admissionForm",
          JSON.stringify({
            personalInformation: studentDetails.personalInformation,
            academicBackground: studentDetails.academicBackground,
            programOfInterest: studentDetails.programOfInterest,
          })
        );

        const existingAttachments = [];
        studentDetails.attachments.forEach((attachment, index) => {
          if (attachment.isNewUpload && attachment.file instanceof File) {
            formData.append(
              `newAttachments`,
              attachment.file,
              attachment.fileName
            );
          } else {
            existingAttachments.push(attachment);
          }
        });

        formData.append(
          "existingAttachments",
          JSON.stringify(existingAttachments)
        );

        const response = await api.post("/student/admission-form", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
        toast.success(response.message || "Student Details Saved!");
        setTimeout(() => {
          navigate("/student/dashboard");
        }, 2000);
      } catch (error) {
        toast.error("Error submitting form. Please try again.");
        console.error("Form submission error:", error);
      }
    }
  };

  return (
    <div className="flex items-center min-h-screen bg-gradient-to-r from-[#fc7b34] to-[#ff974d] p-4">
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
      {/* Form Section */}
      <div className="w-full lg:w-1/2 p-8 bg-white rounded-lg shadow-lg space-y-4">
        <h2 className="text-2xl font-bold mb-6 text-left">
          Student Admission Form
        </h2>
        <StudentForm
          studentDetails={studentDetails}
          handleInput={handleInput}
          handleAcademicInputChange={handleAcademicInputChange}
          removeAcademicEntry={removeAcademicEntry}
          addAcademicEntry={addAcademicEntry}
          handleAttachments={handleAttachments}
          handleRemoveAttachment={handleRemoveAttachment}
          handleSubmit={handleSubmit}
          setModalShow={setModalShow}
          setPreviewUrl={setPreviewUrl}
          setFileName={setFileName}
        />
        {modalShow && (
          <AttachmentModal
            fileName={fileName}
            previewUrl={previewUrl}
            modalShow={modalShow}
            setModalShow={setModalShow}
          />
        )}
      </div>
      <div className="hidden lg:flex items-center justify-center w-1/2 text-center text-white min-h-screen">
        <div>
          <img
            src={logo}
            alt="UniConnect Logo"
            className="w-60 h-60 mx-auto mb-4"
          />
          <h3 className="text-3xl font-semibold">UniConnect</h3>
          <p className="mt-2 text-lg">Connect with students and grow</p>
        </div>
      </div>
    </div>
  );
};

export default AddStudentInfo;
