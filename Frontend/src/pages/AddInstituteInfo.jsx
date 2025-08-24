import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/UniConnect-logo.png";
import placeholderInstitute from "../assets/placeholderInstitute.png";
import Multiselect from "multiselect-react-dropdown";
import { Bounce, toast, ToastContainer } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";
import {
  programOptions,
  scholarshipOptions,
} from "../Dashboard/Institute/data";

const AddInstituteInfo = () => {
  const [previewURL, setPreviewUrl] = useState(placeholderInstitute);
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef();

  useEffect(() => {
    if (!loading && (!user || !user.id)) {
      navigate("/signup");
    }
  }, [loading, user, navigate]);

  const [instituteDetails, setInstituteDetails] = useState({
    info: {
      address: "",
      phoneNumber: "",
      city: "",
      link: "",
      applicationDeadline: "",
    },
    programs: [],
    scholarships: [],
    profilePicture: null,
  });

  const handleProgramSelect = (selectedList, selectedItem) => {
    setInstituteDetails((prevState) => ({
      ...prevState,
      programs: [
        ...prevState.programs,
        {
          programName: selectedItem.name,
          description: "",
          fees: 0,
          financialAidAvailable: false,
        },
      ],
    }));
  };

  const handleProgramRemove = (selectedList, removedItem) => {
    setInstituteDetails((prevState) => ({
      ...prevState,
      programs: prevState.programs.filter(
        (program) => program.programName !== removedItem.name
      ),
    }));
  };

  const handleProgramChange = (index, field, value) => {
    setInstituteDetails((prevState) => {
      const updatedPrograms = [...prevState.programs];
      updatedPrograms[index] = {
        ...updatedPrograms[index],
        [field]: field === "fees" ? parseFloat(value) : value,
      };
      return { ...prevState, programs: updatedPrograms };
    });
  };

  const handleScholarshipSelect = (selectedList, selectedItem) => {
    setInstituteDetails((prevState) => ({
      ...prevState,
      scholarships: [
        ...prevState.scholarships,
        {
          name: selectedItem.name,
          description: "",
          eligibilityCriteria: "",
          scholarshipDeadline: "",
        },
      ],
    }));
  };

  const handleScholarshipRemove = (selectedList, removedItem) => {
    setInstituteDetails((prevState) => ({
      ...prevState,
      scholarships: prevState.scholarships.filter(
        (scholarship) => scholarship.name !== removedItem.name
      ),
    }));
  };

  const handleScholarshipChange = (index, field, value) => {
    setInstituteDetails((prevState) => {
      const updatedScholarships = [...prevState.scholarships];
      updatedScholarships[index] = {
        ...updatedScholarships[index],
        [field]: value,
      };
      return { ...prevState, scholarships: updatedScholarships };
    });
  };

  const handleInput = (event) => {
    const { name, value } = event.target;
    setInstituteDetails((prevState) => ({
      ...prevState,
      info: {
        ...prevState.info,
        [name]: value,
      },
    }));
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
      setInstituteDetails((prevState) => ({
        ...prevState,
        profilePicture: file,
      }));
    }
  };

  const handleProfileClick = () => {
    fileInputRef.current.click();
  };

  
  const validateForm = () => {
    const { info, profilePicture, programs, scholarships } = instituteDetails;
    if (
      !info.address ||
      !info.phoneNumber ||
      !info.city ||
      !info.link ||
      !info.applicationDeadline ||
      programs.length === 0
    ) {
      toast.error(
        "Please fill all the fields and select at least one program."
      );
      return false;
    }
    if (!profilePicture) {
      toast.error("Please upload a profile picture.");
      return false;
    }
    const phoneRegex = /^0[0-9]{9,14}$/;
    if (!phoneRegex.test(info.phoneNumber)) {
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
          "profile",
          JSON.stringify({
            info: instituteDetails.info,
            programs: instituteDetails.programs,
            scholarships: instituteDetails.scholarships,
          })
        );
        formData.append("profilePicture", instituteDetails.profilePicture);

        const response = await api.put("/institute/profile", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        toast.success(response.message || "Institute Details Saved!");
        setTimeout(() => {
          navigate("/institute/dashboard");
        }, 2000);
      } catch (error) {
        toast.error("Error submitting form. Please try again.");
        console.error("Form submission error:", error);
      }
    }
  };

  return (
    <div className="flex items-center min-h-screen bg-gradient-to-r from-[#4e73df] to-[#6a83f8] p-4">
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
      <div className="w-full sm:w-1/2 lg:w-1/2 p-8 bg-white rounded-lg shadow-lg space-y-4">
        <h2 className="text-2xl font-bold mb-6 text-left">
          Institute Information
        </h2>
        <form className="space-y-2" onSubmit={handleSubmit}>
          <div className="flex flex-col items-center mb-6">
            <img
              src={previewURL}
              alt="Profile"
              className="w-32 h-32 rounded-full cursor-pointer border-2 border-gray-300 hover:border-[#4e73df] transition"
              onClick={handleProfileClick}
            />
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
            <small className="text-gray-600 mt-2">
              Click to upload profile image
            </small>
          </div>

          <label htmlFor="phoneNumber" className="block font-medium">
            Contact Number:
          </label>
          <input
            type="tel"
            id="phoneNumber"
            name="phoneNumber"
            placeholder="Phone Number"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
            onChange={handleInput}
            value={instituteDetails.info.phoneNumber}
          />
          <small className="text-gray-500">
            Enter a valid phone number (e.g., +1234567890).
          </small>

          <label htmlFor="address" className="block font-medium">
            Address:
          </label>
          <input
            type="text"
            id="address"
            name="address"
            placeholder="Institute Address"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
            onChange={handleInput}
            value={instituteDetails.info.address}
          />
          <small className="text-gray-500">
            Provide the complete address of the institute.
          </small>

          <label htmlFor="city" className="block font-medium">
            City:
          </label>
          <input
            type="text"
            id="city"
            name="city"
            placeholder="City"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
            onChange={handleInput}
            value={instituteDetails.info.city}
          />
          <small className="text-gray-500">
            Mention the city where the institute is located.
          </small>

          <label htmlFor="link" className="block font-medium">
            Website:
          </label>
          <input
            type="url"
            id="link"
            name="link"
            placeholder="Institute Website"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
            onChange={handleInput}
            value={instituteDetails.info.link}
          />
          <small className="text-gray-500">
            Enter the official website URL (e.g., https://example.com).
          </small>

          <label htmlFor="applicationDeadline" className="block font-medium">
            Application Deadline:
          </label>
          <input
            type="date"
            id="applicationDeadline"
            name="applicationDeadline"
            placeholder="Select the application deadline"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
            onChange={handleInput}
            value={instituteDetails.info.applicationDeadline}
          />
          <small className="text-gray-500">
            Select the last date for applications (e.g., 2025-01-31).
          </small>

          <label htmlFor="programs" className="block font-medium">
            Programs Offered:
          </label>
          <Multiselect
            options={programOptions.map((name) => ({ name }))}
            selectedValues={instituteDetails.programs.map((p) => ({
              name: p.programName,
            }))}
            onSelect={handleProgramSelect}
            onRemove={handleProgramRemove}
            displayValue="name"
            placeholder="Select Programs"
          />
          <small className="text-gray-500">
            Choose all the programs available in the institute.
          </small>

          <div className="my-5">
            {instituteDetails.programs.map((program, index) => (
              <div key={index} className="space-y-4 my-4">
                <h1 className="font-bold">{program.programName}:</h1>
                <input
                  type="text"
                  placeholder="Program Description"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
                  value={program.description}
                  onChange={(e) =>
                    handleProgramChange(index, "description", e.target.value)
                  }
                />
                <small className="text-gray-500">
                  Provide a brief description of the program.
                </small>

                <input
                  type="number"
                  placeholder="Program Fees"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
                  value={program.fees}
                  onChange={(e) =>
                    handleProgramChange(index, "fees", e.target.value)
                  }
                />
                <small className="text-gray-500">
                  Enter the program fee in your local currency.
                </small>

                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={program.financialAidAvailable}
                    onChange={(e) =>
                      handleProgramChange(
                        index,
                        "financialAidAvailable",
                        e.target.checked
                      )
                    }
                    className="rounded text-[#4e73df] focus:ring-2 focus:ring-primaryColor"
                  />
                  <span>Financial Aid Available</span>
                </label>
                <small className="text-gray-500">
                  Check this box if financial aid is available for the program.
                </small>
              </div>
            ))}
          </div>

          <label htmlFor="scholarships" className="block font-medium">
            Scholarships Offered:
          </label>
          <Multiselect
            options={scholarshipOptions.map((name) => ({ name }))}
            selectedValues={instituteDetails.scholarships.map((s) => ({
              name: s.name,
            }))}
            onSelect={handleScholarshipSelect}
            onRemove={handleScholarshipRemove}
            displayValue="name"
            placeholder="Select Scholarships"
          />
          <small className="text-gray-500">
            Choose any scholarships that are offered by the institute.
          </small>

          <div className="my-4">
            {instituteDetails.scholarships.map((scholarship, index) => (
              <div key={index} className="space-y-2 my-4">
                <h1 className="font-bold">{scholarship.name}:</h1>
                <input
                  type="text"
                  placeholder="Scholarship Description"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
                  value={scholarship.description}
                  onChange={(e) =>
                    handleScholarshipChange(
                      index,
                      "description",
                      e.target.value
                    )
                  }
                />
                <small className="text-gray-500">
                  Provide a brief description of the scholarship.
                </small>

                <input
                  type="text"
                  placeholder="Eligibility Criteria"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
                  value={scholarship.eligibilityCriteria}
                  onChange={(e) =>
                    handleScholarshipChange(
                      index,
                      "eligibilityCriteria",
                      e.target.value
                    )
                  }
                />
                <small className="text-gray-500">
                  Enter eligibility criteria for the scholarship.
                </small>

                <input
                  type="date"
                  placeholder="Scholarship Deadline"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primaryColor"
                  value={scholarship.scholarshipDeadline}
                  onChange={(e) =>
                    handleScholarshipChange(
                      index,
                      "scholarshipDeadline",
                      e.target.value
                    )
                  }
                />
                <small className="text-gray-500">
                  Select the scholarship application deadline.
                </small>
              </div>
            ))}
          </div>
          <button
            type="submit"
            className="w-full bg-[#1cc88a] text-white py-2 px-4 rounded-md hover:bg-[#17a673] transition duration-200"
          >
            Submit
          </button>
        </form>
      </div>
      <div className="hidden sm:flex items-center justify-center w-1/2 text-center text-white min-h-screen">
        <div>
          <img
            src={logo || "/placeholder.svg"}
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

export default AddInstituteInfo;
