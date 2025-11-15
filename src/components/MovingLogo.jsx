"use client";
import { motion } from "framer-motion";

import image1 from "../assets/l-1.webp";
import image2 from "../assets/l-2.webp";
import image3 from "../assets/l-3.webp";
import image4 from "../assets/l-4.webp";
import image5 from "../assets/l-5.webp";

const logos = [image1, image2, image3, image4, image5];

export default function MovingLogos() {
  return (
    <div className="w-full overflow-hidden py-10 ">
      <div className="relative w-full">
        <motion.div
          className="flex items-center space-x-20 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {[...logos, ...logos].map((src, index) => (
            <div
              key={index}
              className="flex items-center justify-center flex-shrink-0"
            >
              <img
                src={src}
                alt={`logo-${index}`}
                className="h-16 w-auto opacity-90 hover:opacity-100 transition-all duration-300"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
