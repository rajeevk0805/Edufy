import { coursesData } from "@/data/data";
import React from "react";
import CourseCard from "../CourseCard";

const PopularCourses = ({ title = "Popular Courses", subtitle = "Our popular courses are designed to meet the diverse needs and interests of our students, providing top-notch education and practical skills." }) => {
  return (
    <div className="w-full  bg-[#F0F5F2] h-auto py-12 flex flex-col gap-4">
      <div className="container mx-auto flex flex-col gap-4">
        <h1 className="text-4xl font-bold text-center">{title}</h1>
        <p className="text-center text-gray-600 w-full max-w-2xl mx-auto">
          {subtitle}
        </p>
      </div>
      <div className="container w-full lg:w-[80%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 lg:px-0">
        {coursesData.map((course) => {
            return (
              <div key={course.id}>
                <CourseCard course={course} />
              </div>
            )
        })}

      </div>
    </div>
  );
};

export default PopularCourses;
