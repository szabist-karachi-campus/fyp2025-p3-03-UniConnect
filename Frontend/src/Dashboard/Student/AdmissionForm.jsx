import React, { useState, useEffect } from "react";
import { Bounce, ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Loading from "../../components/Loading";
import api from "../../utils/api";
import { useAuth } from "../../context/AuthContext";
import StudentForm from "../DashComponents/StudentForm";
import AttachmentModal from "../DashComponents/AttachmentModal";

const AdmissionForm = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [modalShow, setModalShow] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [fileName, setFileName] = useState("");
  const [studentDetails, setStudentDetails] = useState({
    personalInformation: {
      fullName: "",
      dateOfBirth: "",
      gender: "",
      nationality: "",
      address: "",
      phoneNumber: "",
      email: "",
      passportNumber: "",
    },
    academicBackground: [
      {
        schoolName: "",
        degree: "",
        gpa: "",
        graduationYear: "",
        subjectGrades: "", // For O/A Level students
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
    fetchData();
  }, [user]);

  const fetchData = async () => {
    try {
      const response = await api.get("/student/admission-form", user.id);
      if (response.admissionForm) {
        // Ensure attachments have proper flags for existing files
        const formData = {
          ...response.admissionForm,
          attachments:
            response.admissionForm.attachments?.map((attachment) => ({
              ...attachment,
              isNewUpload: false, // Mark existing attachments as not new
              isExisting: true, // Flag to identify existing attachments
            })) || [],
        };
        setStudentDetails(formData);
      }
    } catch (error) {
      console.error(error);
      toast.error("Error fetching data");
    }
  };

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
        {
          schoolName: "",
          degree: "",
          gpa: "",
          graduationYear: "",
          subjectGrades: "",
        },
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
    const files = Array.from(event.target.files).map((file) => ({
      fileName: file.name,
      filePath: URL.createObjectURL(file),
      file: file,
      isNewUpload: true,
    }));

    setStudentDetails((prevDetails) => ({
      ...prevDetails,
      attachments: [...prevDetails.attachments, ...files],
    }));

    console.log("Updated attachments:", files);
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
      setLoading(true);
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

        console.log(
          "Attachments before appending:",
          studentDetails.attachments
        );

        // Handle attachments properly
        studentDetails.attachments.forEach((attachment) => {
          if (attachment.isNewUpload && attachment.file instanceof File) {
            // New file upload
            console.log("Adding new file:", attachment.fileName);
            formData.append(
              `attachments`,
              attachment.file,
              attachment.fileName
            );
          } else if (attachment.isExisting || attachment._id) {
            // Existing attachment - preserve it
            console.log("Preserving existing file:", attachment.fileName);
            formData.append(
              `attachments`,
              JSON.stringify({
                fileName: attachment.fileName,
                filePath: attachment.filePath,
                _id: attachment._id,
                isExisting: true,
              })
            );
          }
        });

        // formData.append(
        //   "attachments",
        //   JSON.stringify(existingAttachments)
        // );

        for (const [key, value] of formData.entries()) {
          console.log(key, value);
        }

        const response = await api.post("/student/admission-form", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
        setLoading(false);
        toast.success(response.message || "Student Details Saved!");
        fetchData();
      } catch (error) {
        setLoading(false);
        toast.error("Error submitting form. Please try again.");
        console.error("Form submission error:", error);
      }
    }
  };

  useEffect(() => {
    console.log(studentDetails);
  }, [studentDetails]);

  return (
    <div className="container mx-auto px-4 py-8">
      <ToastContainer position="top-center" transition={Bounce} />
      {loading ? (
        <Loading />
      ) : (
        <div className="bg-white rounded-lg p-10 max-w-3xl mx-auto border border-gray-300">
          <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">
            Student Admission Form
          </h1>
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
      )}
    </div>
  );
};

export default AdmissionForm;
