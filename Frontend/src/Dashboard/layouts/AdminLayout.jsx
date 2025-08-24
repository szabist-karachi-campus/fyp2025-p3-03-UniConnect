import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../DashComponents/Sidebar";
import DashNavbar from "../DashComponents/DashNavbar";

const AdminLayout = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar role="admin" isOpen={isOpen} setIsOpen={setIsOpen}/>

      <div className="w-full flex flex-col h-full overflow-y-scroll">
        <DashNavbar setIsOpen={setIsOpen} />
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
