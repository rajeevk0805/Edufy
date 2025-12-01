import Testimonials from "@/component/Home/Testimonials";
import Image from "next/image";
import React from "react";

const AboutPage = () => {
  return (
    <div className="pt-20 flex flex-col items-center ">
      <div className=" flex flex-col lg:w-[80%] w-full px-4 lg:px-0 items-center gap-4 space-y-10 pb-20">
        <div className="text-center lg:w-1/2 flex flex-col gap-4 pt-10">
          <h1 className="text-6xl font-bold">We’re on a mission</h1>
          <p className="text-lg text-gray-600">
            Our mission is to provide a comprehensive, user-friendly platform
            that integrates all essential business functions into a single.
          </p>
        </div>
        <Image
          src="/images/about.png"
          alt="About Us"
          width={500}
          height={300}
          className="rounded-xl w-full object-cover"
        />
        <div className="w-full flex flex-col lg:flex-row gap-4">
            <h1 className="text-[44px] font-bold ">
              Online learning for modern world.
            </h1>
          <div className="lg:w-1/2 w-full flex flex-col gap-4">
            <p className="text-lg text-gray-600">
              Welcome to Edux, where innovation meets education to create a form
              the Edux transformative learning experience. Founded with a
              passion for empowering learners worldwide, Edux is more than just
              a platform—it's a thriving in the community where knowledge is
              accessible, engaging, and designed to meet the needs of the
              21st-century learner.
            </p>
          <div className="w-full flex justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h1 className="text-[44px] font-bold ">
                100+
              </h1>
              <p className="text-lg text-gray-600">Projects Completed</p>
            </div>
            <div className="flex flex-col gap-2">
              <h1 className="text-[44px] font-bold ">
                300+
              </h1>
              <p className="text-lg text-gray-600">Positive Reviews</p>
            </div>
            <div className="flex flex-col gap-2">
              <h1 className="text-[44px] font-bold ">
                5+
              </h1>
              <p className="text-lg text-gray-600">Years of Experiences</p>
            </div>
          </div>
          </div>
        </div>
      </div>


      <div className="w-full bg-[#F0F5F2]">
        <Testimonials/>
      </div>
    </div>
  );
};

export default AboutPage;
