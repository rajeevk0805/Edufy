"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { HiBars3BottomRight, HiXMark } from "react-icons/hi2";


const Navbar = () => {
  const navLinks = [
    {
      id: 1,
      url: "/",
      label: "Home",
    },
    {
      id: 2,
      url: "/about",
      label: "About",
    },
    {
      id: 3,
      url: "/courses",
      label: "Courses",
    },
    {
      id: 4,
      url: "/testimonials",
      label: "Testimonial",
    },
   
    {
      id: 6,
      url: "/contact",
      label: "Contact",
    },
  ];

  const [navBg, setNavBg] = useState(false);
  const [showNav, setShowNav] = useState(false);

  const handleShowNav = () => {
    setShowNav(!showNav);
  };

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        showNav &&
        !event.target.closest(".mobile-menu") &&
        !event.target.closest(".menu-button")
      ) {
        setShowNav(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showNav]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 50) {
        setNavBg(true);
      } else {
        setNavBg(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className={`fixed ${
        navBg ? "bg-[#0D1714]" : "bg-[#2E574D]"
      } w-full h-20 z-50`}
    >
      <div className="flex justify-between items-center h-full lg:w-[80%] px-6 lg:px-0 mx-auto">
        <Link href="/" className="text-3xl font-bold text-white">Edufy</Link> 
    

        {/* Desktop Navigation */}
        <div className="space-x-4 items-center hidden lg:flex">
          {navLinks.map((item) => {
            return (
              <Link key={item.id} href={item.url}>
                <p className="relative text-xl w-fit block after:block after:content-[''] font-semibold after:absolute after:h-[3px] after:bg-yellow-400 text-white after:w-full after:scale-x-0 hover:after:scale-x-100 after:transition after:duration-300 after:origin-right">
                  {item.label}
                </p>
              </Link>
            );
          })}
        </div>

        <div className="flex space-x-4 items-center justify-between">
          <button className="bg-red-500 text-white md:px-10 px-8 py-2 rounded-lg font-bold hover:bg-red-700 transition-all duration-300 hidden lg:block">
            Sign Up
          </button>
          <button
            className="text-white lg:hidden cursor-pointer menu-button"
            onClick={handleShowNav}
          >
            {showNav ? <HiXMark size={30} /> : <HiBars3BottomRight size={30} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {showNav && (
        <div className="lg:hidden mobile-menu absolute top-20 right-0 w-72 h-screen bg-indigo-800 shadow-lg z-50 border border-blue-500">
          <div className="flex flex-col py-4 w-[80%] mx-auto">
            {navLinks.map((item) => {
              return (
                <Link
                  key={item.id}
                  href={item.url}
                  onClick={() => setShowNav(false)}
                  className="py-3 border-b border-blue-500 last:border-b-0"
                >
                  <p className="text-white text-xl font-semibold hover:text-yellow-400 transition-colors duration-300">
                    {item.label}
                  </p>
                </Link>
              );
            })}
            <button className="bg-red-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-red-700 mt-4 transition-all duration-300 w-full">
              Sign Up
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
