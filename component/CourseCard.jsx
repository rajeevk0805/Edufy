"use client";

import Image from "next/image";
import React from "react";
import { FaStar } from "react-icons/fa6";
import Tilt from "react-parallax-tilt";
import { FaFile } from "react-icons/fa";
import { HiUsers } from "react-icons/hi2";

const CourseCard = ({ course }) => {
  return (
    <Tilt>
      <div className="bg-white rounded-lg overflow-hidden cursor-pointer shadow-md shadow-gray-200 ">
        <div className="">
          <Image
            src={course.image}
            alt={course.title}
            width={400}
            height={400}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-4">
          <h1 className="text-lg font-bold ml-auto relative z-10 h-20 w-20 flex items-center justify-center flex-col -mt-16 rounded-full bg-rose-700 text-white">
            ${course.price}
          </h1>
        </div>

        <div className="flex items-center mt-6 px-4 w-full gap-4">
          <span className="text-gray-800 font-semibold text-lg ">
            {course.category}
          </span>
          <span className="text-gray-600 text-md">{course.author}</span>
        </div>
        <div className="px-4 py-2">
          <h1 className="text-xl font-bold mb-2 text-black">{course.title}</h1>
          <div className="flex gap-2 border-b border-gray-300 pb-6">
            <div className="flex items-center ">
              <FaStar className="text-yellow-500 w-4 h-4" />
              <FaStar className="text-yellow-500 w-4 h-4" />
              <FaStar className="text-yellow-500 w-4 h-4" />
              <FaStar className="text-yellow-500 w-4 h-4" />
              <FaStar className="text-yellow-500 w-4 h-4" />
            </div>
              <span className="text-red-400 font-semibold">(${course.reviewNumber} reviews)</span>
          </div>
          <div className="px-4 mt-4 mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <FaFile className="w-4 h-4 text-red-900"/><span className="font-semibold">{course.lessons} Lessons</span>
            </div>
            <div className="flex items-center gap-2">
                <HiUsers className="w-4 h-4 text-red-900"/><span className="font-semibold">{course.students} Students</span>
            </div>
          </div>
        </div>
      </div>
    </Tilt>
  );
};

export default CourseCard;
