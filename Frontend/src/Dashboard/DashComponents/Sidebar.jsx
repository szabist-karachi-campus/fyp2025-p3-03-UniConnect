import React, { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import logo from "../../assets/UniConnect-logo.png";
import { FaXmark } from "react-icons/fa6";

const Sidebar = ({ role, isOpen, setIsOpen }) => {
  const sidebarLinks = {
    student: [
      { name: "Dashboard", path: "/student/dashboard" },
      { name: "Inbox", path: "/student/inbox" },
      { name: "Admission Form", path: "/student/admissionform" },
      { name: "Institutes", path: "/student/institutes" },
      { name: "Applied Institutes", path: "/student/appliedinstitutes" },
      { name: "Support Ticket", path: "/student/supportticket" },
      { name: "Favourite Institutes", path: "/student/favouriteinstitutes" },
      { name: "Settings", path: "/student/settings" },
    ],
    institute: [
      { name: "Dashboard", path: "/institute/dashboard" },
      { name: "Profile", path: "/institute/profile" },
      { name: "Inbox", path: "/institute/inbox" },
      { name: "Manage Students", path: "/institute/managestudents" },
      { name: "Support Ticket", path: "/institute/supportticket" },
      { name: "Settings", path: "/institute/settings" },
    ],
    admin: [
      { name: "Dashboard", path: "/admin/dashboard" },
      { name: "Manage Institutes", path: "/admin/manageinstitutes" },
      { name: "Manage Students", path: "/admin/managestudents" },
      { name: "Support Ticket", path: "/admin/supportticket" },
      { name: "Settings", path: "/admin/settings" },
    ],
  };

  const sidebarRef = useRef(null);

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  function handleClickOutside(event) {
    if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  }

  return (
    <div>
      <div className="sidebar hidden md:flex flex-col gap-3 bg-gray-800 text-white w-64 p-6 space-y-4 h-full ">
        <div className="flex items-center gap-4 mb-2">
          <img src={logo} alt="UniConnect Logo" className="w-12" />
          <span className="text-lg font-semibold">My Dashboard</span>
        </div>

        <ul>
          {sidebarLinks[role].map((link) => (
            <li key={link.name} className="mb-3">
              <NavLink
                to={link.path}
                className="sidebar-link hover:bg-[#fc6d34] hover:text-white p-3 rounded-md transition duration-300 block"
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      {/* Responsive */}
      <div
      ref={sidebarRef}
        className={`absolute left-0 top-0 sidebar flex md:hidden flex-col gap-3 bg-gray-800 z-50 text-white w-64 p-6 space-y-4 h-full transition ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center gap-4 mb-2 relative">
          <img src={logo} alt="UniConnect Logo" className="w-12" />
          <span className="text-lg font-semibold">My Dashboard</span>
          <FaXmark
            className="absolute right-0 cursor-pointer text-2xl"
            onClick={() => setIsOpen(!isOpen)}
          />
        </div>

        <ul>
          {sidebarLinks[role].map((link) => (
            <li key={link.name} className="mb-3">
              <NavLink
                to={link.path}
                className="sidebar-link hover:bg-[#fc6d34] hover:text-white p-3 rounded-md transition duration-300 block"
                onClick={() => setIsOpen(!isOpen)}
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
