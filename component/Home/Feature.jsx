import React from "react";
import { HiOutlineDesktopComputer } from "react-icons/hi";
import { FaUser } from "react-icons/fa6";
import { TbBulbFilled } from "react-icons/tb";

export const featureData = [
  {
    title: "Learn from anywhere",
    desc: "Learning from anywhere has become a transform aspect of modern education, allowing individuals.",
    icon: <HiOutlineDesktopComputer />,
  },
  {
    title: "Expert Mentors",
    desc: "Expert mentors are invaluable assets in any field, providing seasoned guidance knowledge and.",
    icon: <FaUser />,
  },
  {
    title: "Learn in demand skills",
    desc: "In today's rapidly evolving job market, learning in demand skills is crucial for career advancement.",
    icon: <TbBulbFilled />,
  },
];

const Feature = () => {
  return (
    <div className="w-full bg-[#F0F5F2]">
      <div className="w-full lg:w-[80%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ">
        {featureData.map((feature, index) => (
          <div
            key={index}
            className="flex flex-col w-full h-full items-center justify-start rounded-lg my-12 space-y-6"
          >
            <div className="w-12 h-12 mx-auto bg-white rounded-full flex items-center justify-center">
              {feature.icon}
            </div>
            <h3 className="text-2xl font-semibold text-center">
              {feature.title}
            </h3>
            <p className="text-center">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Feature;
