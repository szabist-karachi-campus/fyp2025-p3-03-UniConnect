import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import api from "../../utils/api";
import Loading from "../../components/Loading";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [data, setData] = useState({});
  const [loadingData, setLoadingData] = useState(false);
  const [userName, setUserName] = useState(
    JSON.parse(localStorage.getItem("username") || "User")
  );

  useEffect(() => {
    if (Object.keys(user).length > 0 && !loading) {
      checkUserDetails();
    }
  }, [user, loading]);

  const checkUserDetails = async () => {
    const response = await api.get("/student/admission-form");
    if (Object.keys(response.admissionForm.personalInformation).length === 0) {
      navigate("/student-info");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoadingData(true);
    const response = await api.get("/student/dashboard");
    setData(response.data);
    setLoadingData(false);
  };

  return (
    <div className="student-dashboard flex h-screen bg-gray-100">
      {!loadingData ? (
        <div className="main-content p-6 flex flex-col w-full">
          <div className="welcome-section bg-gray-200 p-6 rounded-lg mb-6">
            <h1 className="text-2xl font-semibold">Welcome, {userName}!</h1>
          </div>

          <div className="stats-grid grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="stat-card bg-blue-500 text-white p-6 rounded-lg">
              <h2 className="text-2xl font-bold">{data.totalInstitutes}</h2>
              <h2 className="font-semibold text-xl">Total Universities</h2>
            </div>
            <div className="stat-card bg-green-500 text-white p-6 rounded-lg">
              <h2 className="text-2xl font-bold">
                {data.appliedInstitutesCount}
              </h2>
              <h2 className="font-semibold text-xl">
                No. of institutes applied
              </h2>
            </div>
            <div className="stat-card bg-yellow-500 text-white p-6 rounded-lg">
              <h2 className="text-2xl font-bold">
                {data.acceptedApplicationsCount}
              </h2>
              <h2 className="font-semibold text-xl">Accepted By Intitutes</h2>
            </div>
          </div>

          {/* Profile Completion */}
          <div className="profile-completion bg-white shadow p-6 rounded-lg mb-6 hidden">
            <h2 className="text-lg font-semibold">Your Profile Completion</h2>
            <div className="w-full bg-gray-200 rounded-full h-4 mt-4">
              <div
                className="bg-green-500 h-4 rounded-full"
                style={{ width: "75%" }}
              ></div>
            </div>
            <p className="text-gray-600 mt-2">75% completed</p>
          </div>

          {/* Top-Listed Universities */}
          <div className="top-universities bg-white shadow p-6 rounded-lg mb-6">
            <h2 className="text-lg font-semibold mb-4">
              Top Listed Universities
            </h2>

            {data.top3Institutes?.length > 0 ? (
              <ul className="space-y-2">
                {data.top3Institutes.map((institute, index) => (
                  <li key={institute._id} className="border-b pb-2">
                    {index + 1}
                    {")"} {institute.name}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No top-listed universities available.</p>
            )}
          </div>

          {/* University Application Status Table */}
          <div className="application-status bg-white shadow p-6 rounded-lg mb-10">
            <h2 className="text-lg font-semibold mb-4">
              Your University Applications
            </h2>
            {data.studentApplications?.length > 0 ? (
              <table className="table-auto w-full text-left">
                <thead>
                  <tr>
                    <th className="border-b p-2">University</th>
                    <th className="border-b p-2">Program</th>
                    <th className="border-b p-2">Application Status</th>
                  </tr>
                </thead>
                <tbody>
                  {data.studentApplications.map((institute, index) => (
                    <tr key={index}>
                      <td className="border-b p-2">
                        {institute.instituteName}
                      </td>
                      <td className="border-b p-2">{institute.program}</td>
                      <td className="border-b p-2">{institute.status.replace(/\b\w/g, (l) => l.toUpperCase())}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>You haven't applied to any institute yet!</p>
            )}
          </div>

          {/* Search Graph */}
          <div className="search-graph bg-white shadow-md p-6 rounded-lg hidden">
            <h2 className="text-lg font-semibold mb-4 text-gray-800">
              Your Search About Universities
            </h2>

            {/* Graph container */}
            <div className="graph-container bg-gray-100 h-48 rounded-lg flex justify-between items-end p-3 relative">
              {/* Bars */}
              <div className="bar bg-gradient-to-b from-blue-500 to-blue-700 w-1/6 h-3/4 rounded-md transition-all ease-out duration-300"></div>
              <div className="bar bg-gradient-to-b from-teal-500 to-teal-700 w-1/6 h-2/3 rounded-md transition-all ease-out duration-300"></div>
              <div className="bar bg-gradient-to-b from-indigo-500 to-indigo-700 w-1/6 h-5/6 rounded-md transition-all ease-out duration-300"></div>
              <div className="bar bg-gradient-to-b from-orange-500 to-orange-700 w-1/6 h-1/2 rounded-md transition-all ease-out duration-300"></div>
              <div className="bar bg-gradient-to-b from-gray-500 to-gray-700 w-1/6 h-2/5 rounded-md transition-all ease-out duration-300"></div>
              <div className="bar bg-gradient-to-b from-pink-500 to-pink-700 w-1/6 h-3/4 rounded-md transition-all ease-out duration-300"></div>
            </div>

            {/* Day-wise labels */}
            <div className="labels mt-4 flex justify-between text-xs text-gray-600">
              <span>Day 1</span>
              <span>Day 2</span>
              <span>Day 3</span>
              <span>Day 4</span>
              <span>Day 5</span>
              <span>Day 6</span>
            </div>
          </div>
        </div>
      ) : (
        <Loading />
      )}
    </div>
  );
};

export default StudentDashboard;
