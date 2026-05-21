import React from "react";
import circle from "../images/pinkcircle.png";
import sofa from "../images/purplesofa.png";

function UniqueFeatures() {
  return (
    <section className="bg-[#F1F0FF] py-20">
      <div className="container mx-auto flex flex-col lg:flex-row items-center justify-center gap-10 px-4">
        
        {/* Left Side: Stacking Images */}
        <div className="relative flex items-center justify-center w-full lg:w-1/2 h-[400px]">
          {/* Background Circle */}
          <img 
            src={circle} 
            alt="background"
            className="absolute w-[400px] md:w-[450px] object-contain z-0" 
          />
          {/* Sofa on Top */}
          <img 
            src={sofa} 
            alt="sofa"
            className="relative z-10 w-[350px] md:w-[400px] object-contain z-1" 
          />
        </div>

        {/* Right Side: Content */}
        <div className="w-full lg:w-1/2">
          <h2 className="text-3xl font-bold mb-8 text-[#151875] leading-snug">
            Unique Features Of Latest & <br /> Trending Products
          </h2>

          <ul className="space-y-4 mb-10">
            <li className="flex items-start gap-4 text-[#ACABC3] font-medium">
              <span className="w-3 h-3 rounded-full bg-[#FB2E86] mt-1.5 shrink-0"></span>
              All frames constructed with hardwood solids and laminates
            </li>
            <li className="flex items-start gap-4 text-[#ACABC3] font-medium">
              <span className="w-3 h-3 rounded-full bg-[#151875] mt-1.5 shrink-0"></span>
              Reinforced with double wood dowels, glue, screw - nails corner blocks and machine bends
            </li>
            <li className="flex items-start gap-4 text-[#ACABC3] font-medium">
              <span className="w-3 h-3 rounded-full bg-[#2BF5CC] mt-1.5 shrink-0"></span>
              Arms, backs and seats are structurally reinforced
            </li>
          </ul>

          <div className="flex items-center gap-5">
            <button className="bg-[#FB2E86] text-white px-8 py-3 rounded-sm font-semibold hover:bg-[#e02a78] transition-colors shadow-md">
              Add To Cart
            </button>
            <div className="text-[#151875] text-sm font-bold">
              <p>B&B Italian Sofa</p>
              <p>$32.00</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default UniqueFeatures;