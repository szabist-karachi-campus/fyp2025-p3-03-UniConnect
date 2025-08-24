import React, { useEffect, useState } from "react";
import api from "../../utils/api";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const InstituteDashboard = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [data, setData] = useState({});
  const [loadingData, setLoadingData] = useState(false);

  const [userName, setUserName] = useState(
    JSON.parse(localStorage.getItem("username") || "Institute Admin")
  );

  useEffect(() => {
    if (Object.keys(user).length > 0 && !loading) {
      checkUserDetails();
    }
  }, [user, loading]);

  const checkUserDetails = async () => {
    const response = await api.get("/institute/profile");
    if (Object.keys(response.profile.info).length === 0) {
      navigate("/institute-info");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoadingData(true);
    const response = await api.get("/institute/dashboard");
    setData(response.data);
    setLoadingData(false);
  };

  return (
    <div className="university-dashboard flex h-screen bg-gray-100">
      <div className="flex-1 flex flex-col">
        <main className="main-content flex-1 p-6">
          <div className="welcome-section bg-gray-200 p-6 rounded-lg mb-6">
            <h1 className="text-2xl font-semibold">Welcome, {userName}!</h1>
          </div>

          {/* Stats Boxes */}
          <div className="stats-grid grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="stat-card bg-blue-500 text-white p-6 rounded-lg">
              <h2 className="text-2xl font-bold">
                {data.totalAppliedStudents}
              </h2>
              <h2 className="font-semibold text-xl">Total Student Applied</h2>
            </div>
            <div className="stat-card bg-green-500 text-white p-6 rounded-lg">
              <h2 className="text-2xl font-bold">
                {data.acceptedStudentsCount}
              </h2>
              <h2 className="font-semibold text-xl">Accepted Students</h2>
            </div>
            <div className="stat-card bg-yellow-500 text-white p-6 rounded-lg">
              <h2 className="text-2xl font-bold">
                {data.programsOffered?.length}
              </h2>
              <h2 className="font-semibold text-xl">Programs Offered</h2>
            </div>
          </div>

          {/* Students Table */}
          <div className="students-table bg-white shadow p-6 rounded-lg mb-6">
            <h2 className="text-lg font-semibold mb-4">Registered Students</h2>
            {data.top3Students?.length ? (
              <table className="table-auto w-full text-left">
                <thead>
                  <tr>
                    <th className="border-b p-2">Student Name</th>
                    <th className="border-b p-2">Program</th>
                    <th className="border-b p-2">Application Status</th>
                  </tr>
                </thead>
                <tbody>
                  {data.top3Students.map((institute, index) => (
                    <tr key={index}>
                      <td className="border-b p-2">{institute.studentName}</td>
                      <td className="border-b p-2">{institute.program}</td>
                      <td className="border-b p-2">
                        {institute.status.replace(/\b\w/g, (l) =>
                          l.toUpperCase()
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>No Students Applied yet!</p>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default InstituteDashboard;
