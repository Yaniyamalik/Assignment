import React from "react";

const Navbar = () => {
  return (
    <header className="w-full  fixed top-0 left-0 z-50 ">
      <div className="max-w-7xl mx-auto px-4 md:px-3 flex items-center justify-flex-start h-16">
       
        <div className="flex items-center mr-50">
          <a href="/" className="text-4xl font-bold text-black">
            
            RiseAtSeven
          </a>
        </div>

      
        <nav className="hidden md:flex items-center space-x-8 text-[#111111]">
          <a href="/services" className="text-sm font-medium  hover:text-black">
            Services
          </a>
          <a href="/work" className="text-md font-medium  hover:text-black">
            Work
          </a>
          <a href="/about" className="text-md font-medium  hover:text-black">
            About
          </a>
          <a href="/careers" className="text-md font-medium  hover:text-black">
            Careers
          </a>
          <a href="/blog" className="text-md font-medium  hover:text-black">
            Blog
          </a>
        </nav>
        <div className=" flex items-end ml-100">
          <a href="/contact" className="  text-sm font-medium text-white border-2 border-black px-4 py-2 rounded-lg bg-black hover:rounded-xs">
            Get in touch
          </a>
        </div>

        
        <div className="md:hidden ">
          <button className="text-[#111111] hover:text-black focus:outline-none">

            &#9776;
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

