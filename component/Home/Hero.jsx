"use client"
import Image from "next/image";
import React from "react";
import Tilt from "react-parallax-tilt";


const Hero = () => {
  return (
    <div className="w-full min-h-screen bg-white pt-20 relative">
      <div className="flex flex-col lg:flex-row pt-10 md:pt-20 min-h-screen mx-auto w-full lg:w-[80%] gap-8 lg:gap-0">
        <div className="w-full lg:w-1/2 flex flex-col h-full items-center justify-center gap-4 order-2 lg:order-1">
          <div className="w-full flex flex-col gap-6 px-4 sm:px-10 lg:px-0 text-center lg:text-left">
            <h1 className="text-black text-4xl sm:text-5xl md:text-6xl font-bold">
              Study from home with our experts.
            </h1>
            <p className="text-gray-300 text-base sm:text-lg md:text-lg">
              Studying from home has never been more effective or convenient,
              thanks to our team of experts. Our specialized online courses are
              designed to bring the classroom experience to you, no matter where
              you are.
            </p>
          </div>
          <div className="w-full flex justify-center lg:justify-start">
            <button className="relative overflow-hidden text-white font-bold py-2 px-4 rounded-full w-40 cursor-pointer transition-all duration-300 transform active:scale-95 group">
              <span className="absolute inset-0 bg-[#2E574D]"></span>
              <span className="absolute inset-0 bg-[#0D1714] w-0 group-hover:w-full transition-all duration-300 ease-out"></span>
              <span className="relative z-10">Get Started</span>
            </button>
          </div>

          <div className="w-full md:w-140 flex flex-col  h-60 relative mx-auto my-2 ">
            <svg
              width="80"
              height="80"
              viewBox="0 0 80 80"
              className="animate-pulse duration-50 ease-in-out absolute top-10 left-10 z-0"
            > 
              <polygon
                points="40,10 45,35 70,40 45,45 40,70 35,45 10,40 35,35"
                fill="#86efac"
              />
            </svg>
            <svg
              width="80"
              height="80"
              viewBox="0 0 80 80"
              className="animate-pulse duration-100 ease-in-out absolute top-60 right-20 z-0"
            > 
              <polygon
                points="40,10 45,35 70,40 45,45 40,70 35,45 10,40 35,35"
                fill="orange"
              />
            </svg>
            <p className="w-40 text-gray-700 text-center bg-blue-300 px-4 py-1.5 font-semibold rounded-full absolute top-20 left-40 -rotate-25 animate-bounce z-0">UI/UX DESIGN</p>
            <p className="w-40 text-gray-700 text-center bg-orange-300 px-4 py-1.5 font-semibold rounded-full absolute top-40 left-50 rotate-20 animate-bounce z-0">Graphics Design</p>
            <p className="w-40 text-gray-700 text-center bg-yellow-200 px-4 py-1.5 font-semibold rounded-full absolute top-60 left-40 -rotate-10 animate-bounce z-0">Branding Design</p>
          </div>
        </div>

      
         <Tilt className="w-full lg:w-1/2 flex justify-center items-center pb-16 lg:pb-20 pt-10 lg:pt-0 order-2 lg:order-1">
          <Image 
            src="/images/hero.png" 
            alt="Hero" 
            width={500} 
            height={300}
            className="max-w-full h-auto relative z-10"
          />
        </Tilt>
       
      </div>
    </div>
  );
};

export default Hero;