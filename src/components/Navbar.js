import React, { useState,useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { FaFacebook, FaInstagram,FaLinkedin, FaGithub } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Experience", link: "#experience" },
    { name: "Skills", link: "#skills" },
    { name: "Projects", link: "#projects" },
    { name: "Contact", link: "#contact" },
  ];


  useEffect(() => {
    AOS.init({ duration: 1500, once: false, easing: "ease-in-out" });
  }, []);


  return (
    <nav className="fixed w-full top-0 left-0 z-50 bg-white dark:bg-gray-800 shadow">
            <div className="max-w-6xl mx-auto px-6 flex justify-between items-center h-16">
              {/* <h1 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">Muthu</h1> */}
              <img src="/logo.png" alt="Logo" className="logo rounded-full" />
              {/* Desktop Menu */}
              <ul className="hidden md:flex space-x-6">
                {navItems.map((item) => (
                  <li key={item.name}>
                    <a href={item.link} className="hover:text-indigo-600 dark:hover:text-indigo-400">
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
    
              {/* Right Side */}
              <div className="flex items-center space-x-4">
                 <div className="flex justify-center gap-6">
          <a
            href="https://www.facebook.com/sakthi.muthukumaran"
            target="_blank"
            rel="noreferrer"
            className="text-2xl hover:text-indigo-400 transition"
          >
            <FaFacebook />
          </a>
          <a
            href="https://www.instagram.com/muthu_hazel_eyes?igsh=MzFud3lzNmV1bnkx"
            target="_blank"
            rel="noreferrer"
            className="text-2xl hover:text-pink-400 transition"
          >
            <FaInstagram />
          </a>
          <a
      href="https://www.linkedin.com/in/muthukumar-a-52106417a/"
      target="_blank"
      rel="noreferrer"
      className="text-2xl hover:text-blue-600 transition"
    >
      <FaLinkedin />
    </a>
    <a
      href="https://github.com/muthukumar-AM"
      target="_blank"
      rel="noreferrer"
      className="text-2xl hover:text-gray-800 transition"
    >
      <FaGithub />
    </a>
        </div>
                <button
                  className="md:hidden text-2xl"
                  onClick={() => setMenuOpen(!menuOpen)}
                >
                  {menuOpen ? <FaTimes /> : <FaBars />}
                </button>
              </div>
            </div>
    
            {/* Mobile Dropdown */}
            {menuOpen && (
              <ul className="md:hidden bg-white dark:bg-gray-800 px-6 py-4 space-y-4">
                {navItems.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.link}
                      className="block hover:text-indigo-600 dark:hover:text-indigo-400"
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </nav>
  );
}
