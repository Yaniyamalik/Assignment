"use client";

import React, { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const StickyServiceCard = ({ service }) => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const contentRef = useRef(null);
  const leftColumnRef = useRef(null);
const imageRef = useRef(null);
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const content = contentRef.current;
    const leftCol = leftColumnRef.current;
    


    
    let lastY = window.scrollY;
    let direction = "down";

    const handleScroll = () => {
      direction = window.scrollY > lastY ? "down" : "up";
      lastY = window.scrollY;
    };

    window.addEventListener("scroll", handleScroll);
    
gsap.timeline({
  scrollTrigger: {
    trigger: section,
    start: "top bottom",
    end: "bottom top",
    scrub: 1.2,
  }
})
.to(imageRef.current, {
  y: -80,       
  scale: 0.8,  
  ease: "none",
});


    
    gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.2,
      }
    })
    .to(content, {
      opacity: 0,
      y: -50,
      ease: "none",
    });

   
    gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top bottom",
        end: "bottom center",
        scrub: 1.2,
      }
    })
    .to(leftCol, {
      width: "35%",
      ease: "none",
    });


    ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom top",
      onUpdate: (self) => {
        if (direction === "up" && self.progress > 0 && self.progress < 1) {
          title.classList.add("sticky", "top-10", "bg-white", "py-2", "z-40");
        } else {
          title.classList.remove("sticky", "top-10", "bg-white", "py-2", "z-40");
        }
      }
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="mx-auto w-full p-8 md:p-5 flex flex-col md:flex-row 
      gap-8 items-start justify-start border-b-2 border-gray-400 "
    >
   
      <div
        ref={leftColumnRef}
        className="flex-1 flex flex-col gap-20 items-start justify-start z-20"
      >
       
        <h2
          ref={titleRef}
          className="text-3xl md:text-5xl font-bold text-[#111111] leading-tight text-left"
        >
          {service.title}
        </h2>

       
        <div ref={contentRef} className="overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center md:gap-6 mt-4 w-full">
            <p className="text-[#111111] text-lg md:text-xl text-left flex-1">
              {service.description}
            </p>

            <div className="flex flex-wrap gap-3 mt-4 md:mt-0 flex-1">
              {service.keyfeatures.map((f, idx) => (
                <span
                  key={idx}
                  className="bg-white rounded-md text-[#111111] cursor-pointer 
                  px-4 py-2 text-sm md:text-base font-medium h-10 flex items-center"
                >
                  {f}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

     
      <div className="flex-1 flex justify-center md:justify-end mt-6 md:mt-0">
        <div className="overflow-hidden">
          <img
          ref={imageRef}
            src={service.image}
            alt={service.title}
            className="w-full max-w-lg h-auto rounded-lg shadow-md object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default StickyServiceCard;





