import React, { useState } from "react";
import pic1 from "../images/pic1.png";
import pic2 from "../images/pic2.png";
import pic3 from "../images/pic3.png";

function DiscountSection() {
  // 1. State to track which nav item is clicked
  const [activeTab, setActiveTab] = useState("Wood Chair");

  // 2. Mapping the content to your specific imports
  const content = {
    "Wood Chair": {
      title: "20% Discount Of All Products",
      subtitle: "Eams Sofa Compact",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eu eget feugiat habitasse nec, bibendum condimentum.",
      image: pic1 // Using pic1
    },
    "Plastic Chair": {
      title: "15% Discount Of All Plastic Items",
      subtitle: "Modern Shell Chair",
      description: "Experience the comfort of our ergonomically designed plastic collection, built for style and durability.",
      image: pic2 // Using pic2
    },
    "Sofa Collection": {
      title: "10% Discount Of All Sofa Sets",
      subtitle: "Luxury Living Sofa",
      description: "Transform your living room with our premium sofa collection, featuring high-density foam and velvet finish.",
      image: pic3 // Using pic3
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        
        {/* Section Main Title */}
        <h2 className="text-4xl text-center font-bold text-[#151875] mb-4">
          Discount Item
        </h2>

        {/* 3. The Navigation (Wood Chair, Plastic Chair, etc.) */}
        <div className="flex justify-center items-center gap-6 mb-12">
          {Object.keys(content).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="group relative flex items-center transition-all duration-300"
            >
              <span className={`text-lg ${
                activeTab === tab 
                ? "text-[#FB2E86] underline underline-offset-8 font-medium" 
                : "text-[#151875] hover:text-[#FB2E86]"
              }`}>
                {tab}
              </span>
              
              {/* The Pink Dot from the image */}
              {activeTab === tab && (
                <span className="ml-1 w-1.5 h-1.5 rounded-full bg-[#FB2E86]"></span>
              )}
            </button>
          ))}
        </div>

        {/* 4. Content Area: Grid with Text and Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
          
          {/* Left Side: Info */}
          <div className="animate-fadeIn">
            <h3 className="text-3xl font-bold text-[#151875] mb-4">
              {content[activeTab].title}
            </h3>
            <h4 className="text-[#FB2E86] text-xl mb-6 font-medium">
              {content[activeTab].subtitle}
            </h4>
            <p className="text-[#B7BACB] leading-relaxed mb-8 max-w-lg">
              {content[activeTab].description}
            </p>

            {/* Checkmark List */}
            <div className="grid grid-cols-2 gap-y-4 mb-10 text-[#B7BACB] text-sm md:text-base">
              <div className="flex items-center gap-2">
                <span className="text-[#FB2E86] font-bold text-lg">✓</span> Material expose like metals
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#FB2E86] font-bold text-lg">✓</span> Clear lines and geometric figures
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#FB2E86] font-bold text-lg">✓</span> Simple neutral colours.
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#FB2E86] font-bold text-lg">✓</span> Material expose like metals
              </div>
            </div>

            <button className="bg-[#FB2E86] text-white px-10 py-3 rounded-sm font-medium hover:bg-[#e02a78] transition-all active:scale-95 shadow-lg">
              Shop Now
            </button>
          </div>

          {/* Right Side: Image and Decorative Circle */}
          <div className="relative flex justify-center items-center mt-12 lg:mt-0">
            {/* The light pink background circle */}
            <div className="absolute w-72 h-72 md:w-[450px] md:h-[450px] bg-[#FFF6FB] rounded-full -z-10"></div>
            
            <img
              key={activeTab} // Using key ensures the animation restarts on switch
              src={content[activeTab].image}
              alt={activeTab}
              className="w-full max-w-md object-contain relative z-10 transition-all duration-700 animate-fadeIn"
            />
          </div>

        </div>
      </div>
    </section>
  );
}

export default DiscountSection;