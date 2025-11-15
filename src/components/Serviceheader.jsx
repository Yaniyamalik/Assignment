import React, { useEffect, useRef } from "react";
import image1 from "../assets/sh-1.webp";
import { motion } from "framer-motion";
export const Serviceheader = () => {
  const refs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.2 }
    );

    refs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });
  }, []);

  return (
    <div className="w-full pt-20 px-6 md:px-12 lg:px-20 overflow-hidden border-b-1 border-gray-400 pb-20 ">

      <div className="grid grid-cols-12 gap-x-10 gap-y-16 items-center">

      
        <div
          ref={(el) => refs.current[0] = el}
          className="col-span-12 lg:col-span-6 reveal"
        >
          <h1 className="flex items-center flex-wrap text-left text-[#111111]
                         font-semibold text-[50px] md:text-[72px] lg:text-[80px]
                         leading-[1.05] tracking-tight">

            Our
            <img
              src={image1}
              alt="logo"
              className="w-[80px] h-[90px] rounded-md mx-4 
                         transition-transform duration-300 hover:scale-[1.08]"
            />
            Services
          </h1>
        </div>

       
        <div
          ref={(el) => refs.current[1] = el}
          className="col-span-12 lg:col-span-6 flex flex-col gap-6 reveal"
        >

          <p className="text-left text-[#111111] text-[26px] md:text-[32px]
                        lg:text-[36px] leading-[1.2] font-medium tracking-tight">
            We push users along the funnel through performance-driven
            content marketing.
          </p>

          <a
  className="relative inline-block whitespace-nowrap bg-white text-black text-lg md:text-xl 
             font-medium rounded-lg px-6 py-3 cursor-pointer rounded-lg
             overflow-hidden transition-all duration-300 w-45 h-15 hover:rounded-xs hover:scale-[1.05]"
>
  <span className="inline-block transform transition-transform duration-300 hover:-translate-y-5 ">
    Connect with us
  </span>
</a>

        </div>
      </div>

    </div>
  );
};

