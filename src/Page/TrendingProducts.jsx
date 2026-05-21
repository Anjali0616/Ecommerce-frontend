import React from "react";
import pic1 from "../images/pic1.png";
import pic2 from "../images/pic2.png";
import pic3 from "../images/pic3.png";
import pic4 from "../images/pic4.png";

function TrendingProducts() {
  const products = [
    { id: 1, img: pic1, name: "Comfort Chair", price: "$45.00" },
    { id: 2, img: pic2, name: "Comfort Chair", price: "$45.00" },
    { id: 3, img: pic3, name: "Comfort Chair", price: "$45.00" },
    { id: 4, img: pic4, name: "Comfort Chair", price: "$45.00" },
  ];

  return (
    <section className="py-20">
      <h2 className="text-3xl text-center font-bold mb-12 text-[#151875]">
        Trending Products
      </h2>

      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-4">
        {products.map((item) => (
          /* Main Card Container */
          <div key={item.id} className="group text-center">
            
            {/* The Square Hover Area */}
            <div className="relative flex items-center justify-center bg-[#F6F7FB] w-full aspect-square transition-all duration-300 group-hover:bg-white group-hover:shadow-2xl overflow-hidden border-b-4 border-transparent group-hover:border-[#7E33E0]">
              
              {/* Product Image */}
              <img
                src={item.img}
                alt={item.name}
                className="h-48 w-48 object-contain transition-transform duration-300 group-hover:scale-105"
              />

              {/* The "View Shop" Button */}
              <button className="absolute bottom-5 bg-[#08D15F] text-white px-5 py-2.5 rounded-sm text-sm font-medium opacity-0 translate-y-10 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 shadow-lg">
                View Shop
              </button>
            </div>

            {/* Product Details */}
            <div className="mt-5">
              <p className="font-bold text-[#151875] text-lg hover:text-[#fb2e86] transition-colors cursor-pointer">
                {item.name}
              </p>
              <p className="text-[#151875] font-semibold mt-1">
                {item.price}
              </p>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}

export default TrendingProducts;