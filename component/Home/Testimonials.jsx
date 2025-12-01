import React from "react";
import Slider from "../Helper/Slider";

const Testimonials = () => {
  return (
    <div className="bg-[#F0F5F2] w-full py-20">
      <div className="w-full lg:w-[80%] px-4 lg:px-0 mx-auto flex flex-col lg:flex-row items-center gap-8">
        <div className="text-center lg:text-left lg:w-1/3 flex flex-col gap-8">
          <h1 className="text-[#1D3550] text-5xl font-bold">
            What our students says.
          </h1>
          <p className="text-gray-600 font-semibold text-md">
            At Edux, our courses are meticulously curated and delivered by a
            network of highly skilled trainers who are experts in their
            respective fields. Each trainer at Edux.
          </p>
        </div>

        {/* Slider */}
        <div className="slider w-full lg:w-2/3 h-[300px] bg-white overflow-hidden rounded-lg flex flex-col justify-center">
          <Slider />
        </div>
      </div>
    </div>
  );
};

export default Testimonials;