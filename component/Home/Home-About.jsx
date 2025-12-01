import Image from "next/image";
import React from "react";
import { IoBookOutline } from "react-icons/io5";
import { RiGraduationCapFill } from "react-icons/ri";

const HomeAbout = () => {
  return (
    <div className="w-full lg:w-[80%] mx-auto bg-white flex flex-col lg:flex-row items-center justify-center gap-10 my-10">
      <Image
        src="/images/about-home.png"
        alt="about"
        width={500}
        height={500}
        className="w-full lg:w-1/2 object-cover px-10 lg:px-0 order-1 lg:order-2"
      />
      <div className="w-full lg:w-1/2 px-10 lg:px-0 flex flex-col gap-4">
        <h1 className="text-4xl font-bold text-black">
          Creating a community of learners.
        </h1>
        <p className="text-gray-600">
          At Edufy, we're dedicated to transforming education by providing
          a diverse range of high-quality courses that cater to learners of all
          levels.
        </p>

        <div className="w-full flex gap-4 items-start">
          <div className="w-12 h-12 mx-auto bg-[#F0F5F2] rounded-full flex items-center justify-center p-4">
            <IoBookOutline size={30} className="font-bold text-black" />
          </div>
          <div className="flex flex-col items-start gap-2">
            <h2 className="text-2xl font-semibold text-black">
              Wide Range of Courses
            </h2>
            <p className="text-gray-600">
              Explore diverse courses across various disciplines, from technical
              skills to creative arts, tailored to meet different learning
              needs.
            </p>
          </div>
        </div>
        <div className="w-full flex gap-4 items-start">
          <div className="w-12 h-12 mx-auto bg-[#F0F5F2] rounded-full flex items-center justify-center p-4">
            <RiGraduationCapFill size={30} className="font-bold text-black" />
          </div>
          <div className="flex flex-col items-start gap-2">
            <h2 className="text-2xl font-semibold text-black">
              Expert Instructors
            </h2>
            <p className="text-gray-600">
              Learn from industry-leading experts and experienced educators who
              bring real-world insights and practical knowledge.
            </p>
          </div>
        </div>
        
        <div className="flex flex-col items-start mt-4">
          <button className="relative overflow-hidden text-white font-bold py-2 px-4 rounded-full w-40 cursor-pointer transition-all duration-300 transform active:scale-95 group">
            <span className="absolute inset-0 bg-[#2E574D]"></span>
            <span className="absolute inset-0 bg-[#0D1714] w-0 group-hover:w-full transition-all duration-300 ease-out"></span>
            <span className="relative z-10">Get Started</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomeAbout;