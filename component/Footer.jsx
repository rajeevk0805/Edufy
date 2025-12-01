import React from "react";
import { FaFacebook, FaInstagram, FaXTwitter, FaYoutube } from "react-icons/fa6";

const Footer = () => {
  return (
    <div className="w-full bg-[#fdfefe]">
      <div className="w-full lg:w-[80%] px-4 lg:px-0 mx-auto py-12">
        <div className="flex flex-col lg:flex-row items-start gap-8">
          <div className="flex flex-col items-start gap-4 w-full lg:w-1/3">
            <h1 className="text-black text-4xl font-bold">Edufy</h1>
            <p className="text-gray-600">
              At Edufy, we provide top-tier E-learning services to meet all your
              educational needs. Whether you're a student, educator, or lifelong
              learner, we've got you covered.
            </p>
            <div className="flex flex-row items-center gap-4">
              <a href="https://www.facebook.com" target="_blank" className="border border-gray-300 rounded-full p-2">
                <FaFacebook size={24} color="blue" />
              </a>
              <a href="https://www.instagram.com" target="_blank" className="border border-gray-300 rounded-full p-2">
                <FaInstagram size={24} color="red" />
              </a>
              <a href="https://www.x.com" target="_blank" className="border border-gray-300 rounded-full p-2">
                <FaXTwitter size={24} color="black" />
              </a>
              <a href="https://www.youtube.com" target="_blank" className="border border-gray-300 rounded-full p-2">
                <FaYoutube size={24} color="red" />
              </a>
            </div>
          </div>

          <div className="flex justify-between w-full lg:w-2/3">
            <div className="flex flex-col items-start gap-4">
              <h1 className="text-black text-2xl font-bold">Useful Links</h1>
              <div className="flex flex-col items-start gap-2">
                <a href="#" className="text-gray-600 hover:text-gray-800 transition-colors duration-300">Home</a>
                <a href="#" className="text-gray-600 hover:text-gray-800 transition-colors duration-300">About</a>
                <a href="#" className="text-gray-600 hover:text-gray-800 transition-colors duration-300">Courses</a>
                <a href="#" className="text-gray-600 hover:text-gray-800 transition-colors duration-300">Contact</a>
              </div>
            </div>

            <div className="flex flex-col items-start gap-4">
              <h1 className="text-black text-2xl font-bold">Popular Courses</h1>
              <div className="flex flex-col items-start gap-2">
                <a href="#" className="text-gray-600 hover:text-gray-800 transition-colors duration-300">Web Development</a>
                <a href="#" className="text-gray-600 hover:text-gray-800 transition-colors duration-300">Data Science</a>
                <a href="#" className="text-gray-600 hover:text-gray-800 transition-colors duration-300">Machine Learning</a>
                <a href="#" className="text-gray-600 hover:text-gray-800 transition-colors duration-300">Cybersecurity</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Copyright Section */}
      <div className="w-full bg-gray-100 py-6">
        <div className="w-full lg:w-[80%] px-4 lg:px-0 mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 text-sm">
              &copy; {new Date().getFullYear()} Edufy. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#" className="text-gray-600 hover:text-gray-800 text-sm">Privacy Policy</a>
              <a href="#" className="text-gray-600 hover:text-gray-800 text-sm">Terms of Service</a>
              <a href="#" className="text-gray-600 hover:text-gray-800 text-sm">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;