"use client";
import Image from "next/image";
import React, { useState } from "react";
import { FaBookOpen, FaCheck, FaUser } from "react-icons/fa6";
import { FiChevronDown, FiMinus } from "react-icons/fi";

import Tilt from "react-parallax-tilt";

const WorkingSection = () => {
  // Change state to track which step is open by its number
  const [openStep, setOpenStep] = useState(null);

  const steps = [
    {
      number: 1,
      title: "Create an account",
      description: "Sign up for a free account on Edux. It's quick and easy.",
      icon: <FaUser />,
    },
    {
      number: 2,
      title: "Choose a course",
      description:
        "Browse our wide range of courses and select the one that suits your needs.",
      icon: <FaCheck />,
    },
    {
      number: 3,
      title: "Start learning",
      description:
        "Get started on your learning journey with Edux. Join live sessions, access recordings, and ask questions.",
      icon: <FaBookOpen />,
    },
  ];

  // Function to toggle a specific step
  const toggleStep = (stepNumber) => {
    setOpenStep(openStep === stepNumber ? null : stepNumber);
  };

  return (
    <div className="w-full bg-white">
      <div className="w-full lg:w-[80%] flex flex-col lg:flex-row gap-8  mx-auto py-16">
        <div className="w-full lg:w-1/2">
          <div className="w-full">
            <h1 className="text-3xl md:text-4xl font-bold text-center lg:text-left mb-12">
              Learn in 3 simple steps on Edux.
            </h1>
          </div>
          <div className="w-full px-4 lg:px-0 flex flex-col">
            {steps.map((step) => (
              <div
                key={step.number}
                className={`border rounded-3xl p-6 mb-6 cursor-pointer transition-all duration-300 ${
                  openStep === step.number
                    ? "border-black shadow-md"
                    : "border-gray-200"
                }`}
                onClick={() => toggleStep(step.number)}
              >
                <div className="flex items-center justify-between">
                  {/* Left section */}
                  <div className="flex items-center gap-4">
                    <div className="bg-green-900 text-white p-4 rounded-full text-2xl">
                      {step.icon}
                    </div>
                    <h2 className="text-2xl font-semibold">{step.title}</h2>
                  </div>

                  {/* Right arrow */}
                  <div className="text-2xl">
                    {openStep === step.number ? <FiMinus /> : <FiChevronDown />}
                  </div>
                </div>

                {/* Expandable Content */}
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    openStep === step.number
                      ? "max-h-60 mt-4 opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-gray-600 text-lg leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Tilt className="w-full lg:w-1/2 flex justify-center items-center">
          <Image
            src="/images/working-section.png"
            alt="Working section image"
            width={400}
            height={400}
            className=" w-full object-cover px-10 lg:px-0 order-1 lg:order-2"
          />
        </Tilt>
      </div>
    </div>
  );
};

export default WorkingSection;
