import React, { useState } from "react";
import pic1 from "../../images/pic1.png";
import pic2 from "../../images/pic2.png";
import pic3 from "../../images/pic3.png";

function DiscountItem() {
  const [activeTab, setActiveTab] = useState("Wood Chair");
  const content = {
    "Wood Chair": { title: "20% Discount Of All Products", subtitle: "Eams Sofa Compact", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eu eget feugiat habitasse nec, bibendum condimentum.", image: pic1 },
    "Plastic Chair": { title: "15% Discount Of All Plastic Items", subtitle: "Modern Shell Chair", description: "Experience the comfort of our ergonomically designed plastic collection, built for style and durability.", image: pic2 },
    "Sofa Collection": { title: "10% Discount Of All Sofa Sets", subtitle: "Luxury Living Sofa", description: "Transform your living room with our premium sofa collection, featuring high-density foam and velvet finish.", image: pic3 },
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl text-center font-bold text-[#151875] mb-4">Discount Item</h2>
        <div className="flex justify-center items-center gap-6 mb-12">
          {Object.keys(content).map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className="group relative flex items-center transition-all duration-300">
              <span className={`text-lg ${activeTab === tab ? "text-[#FB2E86] underline underline-offset-8 font-medium" : "text-[#151875] hover:text-[#FB2E86]"}`}>{tab}</span>
              {activeTab === tab && <span className="ml-1 w-1.5 h-1.5 rounded-full bg-[#FB2E86]"></span>}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
          <div>
            <h3 className="text-3xl font-bold text-[#151875] mb-4">{content[activeTab].title}</h3>
            <h4 className="text-[#FB2E86] text-xl mb-6 font-medium">{content[activeTab].subtitle}</h4>
            <p className="text-[#B7BACB] leading-relaxed mb-8 max-w-lg">{content[activeTab].description}</p>
            <div className="grid grid-cols-2 gap-y-4 mb-10 text-[#B7BACB] text-sm md:text-base">
              <div className="flex items-center gap-2"><span className="text-[#FB2E86] font-bold text-lg">✓</span> Material expose like metals</div>
              <div className="flex items-center gap-2"><span className="text-[#FB2E86] font-bold text-lg">✓</span> Clear lines and geometric figures</div>
              <div className="flex items-center gap-2"><span className="text-[#FB2E86] font-bold text-lg">✓</span> Simple neutral colours.</div>
              <div className="flex items-center gap-2"><span className="text-[#FB2E86] font-bold text-lg">✓</span> Material expose like metals</div>
            </div>
            <button className="bg-[#FB2E86] text-white px-10 py-3 rounded-sm font-medium hover:bg-[#e02a78] transition-all active:scale-95 shadow-lg">Shop Now</button>
          </div>
          <div className="relative flex justify-center items-center mt-12 lg:mt-0">
            <div className="absolute w-72 h-72 md:w-[450px] md:h-[450px] bg-[#FFF6FB] rounded-full -z-10"></div>
            <img key={activeTab} src={content[activeTab].image} alt={activeTab} className="w-full max-w-md object-contain relative z-10 transition-all duration-700" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default DiscountItem;
