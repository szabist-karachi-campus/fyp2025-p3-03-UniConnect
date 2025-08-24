import React, { useEffect, useState } from "react";
import api from "../../utils/api";

const AdminDashboard = () => {
  const [data, setData] = useState({});
  const [loadingData, setLoadingData] = useState(false);

  const [userName, setUserName] = useState(
    JSON.parse(localStorage.getItem("username") || "Admin")
  );

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoadingData(true);
    const response = await api.get("/admin/dashboard");
    console.log(response.data);
    setData(response.data);
    setLoadingData(false);
  };

  return (
    <div className="admin-dashboard flex h-screen bg-gray-100">
      <div className="flex-1 flex flex-col">
        <main className="main-content flex-1 p-6">
          {/* Welcome Section */}
          <div className="welcome-section bg-gray-200 p-6 rounded-lg mb-6">
            <h1 className="text-2xl font-semibold">Welcome, {userName}!</h1>
          </div>

          {/* Stats Boxes */}
          <div className="stats-grid grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="stat-card bg-blue-500 text-white p-6 rounded-lg">
              <h2 className="text-2xl font-bold">{data.totalInstitutes}</h2>
              <h2 className="font-semibold text-xl">Total Universities</h2>
            </div>
            <div className="stat-card bg-green-500 text-white p-6 rounded-lg">
              <h2 className="text-2xl font-bold">{data.totalStudents}</h2>
              <h2 className="font-semibold text-xl">Total Students</h2>
            </div>
            <div className="stat-card bg-yellow-500 text-white p-6 rounded-lg">
              <h2 className="text-2xl font-bold">{data.pendingApplications}</h2>
              <h2 className="font-semibold text-xl">Pending Applications</h2>
            </div>
          </div>

          {/* Universities Table */}
          <div className="universities-table bg-white shadow p-6 rounded-lg mb-6">
            <h2 className="text-lg font-semibold mb-4">
              Registered Universities
            </h2>
            {data.top3Institutes?.length > 0 ? (
              <table className="table-auto w-full text-left">
                <thead>
                  <tr>
                    <th className="border-b p-2">University Name</th>
                    <th className="border-b p-2">Location</th>
                    <th className="border-b p-2">Programs Offerred</th>
                  </tr>
                </thead>
                <tbody>
                  {data.top3Institutes.map((institute, index) => (
                    <tr key={index}>
                      <td className="border-b p-2">{institute.name}</td>
                      <td className="border-b p-2">{institute.city}</td>
                      <td className="border-b p-2">
                        {institute.programsOffered}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>No institutes yet!</p>
            )}
          </div>

          {/* Application Status Table */}
          <div className="universities-table bg-white shadow p-6 rounded-lg mb-6">
            <h2 className="text-lg font-semibold mb-4">
              Application Status Overview
            </h2>
            {data.top3InstitutesByApplications?.length > 0 ? (
              <table className="table-auto w-full text-left">
                <thead>
                  <tr>
                    <th className="border-b p-2">University</th>
                    <th className="border-b p-2">Program Offerred</th>
                    <th className="border-b p-2">Total Applications</th>
                    <th className="border-b p-2">Accepted</th>
                    <th className="border-b p-2">Rejected</th>
                  </tr>
                </thead>
                <tbody>
                  {data.top3InstitutesByApplications.map((institute, index) => (
                    <tr key={index}>
                      <td className="border-b p-2">{institute.name}</td>
                      <td className="border-b p-2">
                        {institute.programsOffered}
                      </td>
                      <td className="border-b p-2">
                        {institute.totalApplications}
                      </td>
                      <td className="border-b p-2">
                        {institute.acceptedApplications}
                      </td>
                      <td className="border-b p-2">
                        {institute.rejectedApplications}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>No institutes yet!</p>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
