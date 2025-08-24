import { Link, useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "../constants";
import { navbarVariants } from "../constants/motion";
import { useResizeX, useScrollY } from "../hooks";
import logo from "../assets/UniConnect-logo.png";
import { FaBars, FaTimes } from "react-icons/fa";

const mobileMenuVariants = {
  hidden: { x: "100%" },
  visible: { x: 0 },
  exit: { x: "100%" },
};

const Header = () => {
  const sidebarRef = useRef();
  const { pathname } = useLocation();
  const [toggleMenu, setToggleMenu] = useState(false);
  const resized = useResizeX(992);
  const scrolled = useScrollY(100);

  useEffect(() => {
    if (resized) setToggleMenu(false);
  }, [resized]);

  useEffect(() => {
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  });

  const handleOutsideClick = (event) => {
    if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
      setToggleMenu(false);
    }
  };

  return (
    <motion.header
      layout
      variants={navbarVariants}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className={`fixed flex items-center z-[1000] h-[70px] w-full bg-white shadow ${
        scrolled ? "shadow-md" : ""
      }`}
    >
      <nav className="container flex items-center justify-between px-4 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-gray-900 flex items-center gap-2"
        >
          <img src={logo} alt="UniConnect Logo" className="w-12 h-12" />
          UniConnect
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-x-8">
          <ul className="flex items-center gap-x-4">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`link font-semibold ${
                    pathname === `#${link.id}` ? "text-primaryColor" : ""
                  }`}
                >
                  {link.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/signup"
            className="bg-white text-black border border-gray-300 hover:bg-secondaryColor hover:text-white px-6 py-3 rounded-full font-bold transition duration-300"
          >
            Register!
          </Link>
          <Link
            to="/login"
            className="bg-primaryColor text-white px-6 py-3 rounded-full font-bold hover:bg-primaryColor-dark transition duration-300"
          >
            Log In
          </Link>
        </div>

        {/* Mobile Menu Icon */}
        <div
          className="flex md:hidden w-6 h-6 cursor-pointer text-2xl text-gray-800"
          onClick={() => setToggleMenu(!toggleMenu)}
        >
          {toggleMenu ? <FaTimes /> : <FaBars />}
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {toggleMenu && (
          <motion.div
            ref={sidebarRef}
            className="fixed top-0 right-0 h-full w-96 bg-white shadow-lg z-40 p-6 flex flex-col justify-between py-10"
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            {/* Close Icon */}
            <div className="absolute right-4 top-4">
              <FaTimes
                className="text-2xl text-gray-800 cursor-pointer"
                onClick={() => setToggleMenu(false)}
              />
            </div>
            <ul className="flex flex-col gap-y-6">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="block text-lg font-semibold text-gray-800 hover:text-primaryColor"
                    onClick={() => setToggleMenu(false)}
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex gap-4">
              <Link
                to="/signup"
                className="bg-white text-black border border-gray-300 hover:bg-secondaryColor hover:text-white px-4 py-2 rounded-full font-bold transition duration-300 w-28 text-center"
              >
                Register!
              </Link>
              <Link
                to="/login"
                className="bg-primaryColor text-white px-4 py-2 rounded-full font-bold hover:bg-primaryColor-dark transition duration-300 w-28 text-center"
              >
                Log In
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
