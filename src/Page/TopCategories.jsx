import React from "react";
import pic1 from "../images/pic1.png";
import pic2 from "../images/pic2.png";
import pic3 from "../images/pic3.png";
import pic4 from "../images/pic4.png";

function TopCategories() {
  const categories = [
    { id: 1, img: pic1, name: "Mini LCW Chair", price: "$56.00" },
    { id: 2, img: pic2, name: "Mini LCW Chair", price: "$56.00" },
    { id: 3, img: pic3, name: "Mini LCW Chair", price: "$56.00" },
    { id: 4, img: pic4, name: "Mini LCW Chair", price: "$56.00" },
  ];

  return (
    <section className="py-20">
      <h2 className="text-3xl text-center font-bold mb-12 text-[#151875]">
        Top Categories
      </h2>

      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center px-4">
        {categories.map((item) => (
          <div key={item.id} className="group relative cursor-pointer">
            
            {/* 1. The Decorative Purple Ring (Appears behind the circle on hover) */}
            <div className="absolute top-0 left-1/2 -translate-x-[52%] -mt-1 w-[260px] h-[260px] rounded-full border-l-8 border-b-8 border-[#7E33E0] opacity-0 transition-all duration-300 group-hover:opacity-100 -z-10 hidden lg:block"></div>

            {/* 2. Main Image Container (The Circle) */}
            <div className="relative flex items-center justify-center bg-[#F6F7FB] rounded-full w-64 h-64 mx-auto transition-all duration-300 overflow-hidden shadow-sm group-hover:shadow-md">
              
              {/* Product Image */}
              <img 
                src={item.img} 
                alt={item.name} 
                className="h-36 object-contain transition-transform duration-300 group-hover:scale-110"
              />

              {/* 3. The "View Shop" Button (Now inside the circle) */}
              <button className="absolute bottom-5 bg-[#08D15F] text-white px-4 py-2 rounded-sm text-[10px] font-medium opacity-0 translate-y-8 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 z-20">
                View Shop
              </button>
            </div>

            {/* 4. Product Details */}
            <div className="mt-6">
              <p className="text-[#151875] text-lg font-medium">{item.name}</p>
              <p className="text-[#151875] mt-1">{item.price}</p>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}

export default TopCategories;