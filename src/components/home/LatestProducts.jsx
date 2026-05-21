import React, { useState } from "react";
import { ShoppingCart, Heart, Search } from "lucide-react";
import pic1 from "../../images/pic1.png";
import pic2 from "../../images/pic2.png";
import pic3 from "../../images/pic3.png";
import pic4 from "../../images/pic4.png";

function LatestProducts() {
  const [activeTab, setActiveTab] = useState("New Arrival");
  const tabs = ["New Arrival", "Best Seller", "Featured", "Special Offer"];
  const products = [
    { id: 1, name: "Comfort Handy Craft", price: "$42.00", oldPrice: "$65.00", img: pic1, sale: true },
    { id: 2, name: "Comfort Handy Craft", price: "$42.00", oldPrice: "$65.00", img: pic2, sale: true },
    { id: 3, name: "Comfort Handy Craft", price: "$42.00", oldPrice: "$65.00", img: pic3, sale: true },
    { id: 4, name: "Comfort Handy Craft", price: "$42.00", oldPrice: "$65.00", img: pic4, sale: true },
    { id: 5, name: "Comfort Handy Craft", price: "$42.00", oldPrice: "$65.00", img: pic1, sale: true },
    { id: 6, name: "Comfort Handy Craft", price: "$42.00", oldPrice: "$65.00", img: pic2, sale: true },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl text-center font-bold text-[#151875] mb-6">Latest Products</h2>
        <div className="flex justify-center items-center gap-8 mb-16">
          {tabs.map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`text-lg transition-all duration-300 ${activeTab === tab ? "text-[#FB2E86] underline underline-offset-8" : "text-[#151875]"}`}>{tab}</button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative bg-[#F7F7F7] flex items-center justify-center h-80 transition-all duration-300 group-hover:bg-white overflow-hidden shadow-sm">
                {product.sale && (
                  <div className="absolute top-4 left-4 -rotate-[22deg] w-20 h-7 bg-[#3F509E] text-white flex items-center justify-center text-xs font-semibold z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">Sale</div>
                )}
                <img src={product.img} alt={product.name} className="h-56 object-contain transition-transform duration-300 group-hover:scale-105" />
                <div className="absolute top-1/2 left-4 flex flex-col gap-3 -translate-y-1/2 opacity-0 -translate-x-10 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 z-20">
                  <button className="p-2.5 bg-[#EEEFFB] text-[#151875] rounded-full hover:bg-[#FB2E86] hover:text-white transition-colors"><ShoppingCart size={18}/></button>
                  <button className="p-2.5 text-[#151875] hover:text-[#FB2E86] transition-colors"><Heart size={18}/></button>
                  <button className="p-2.5 text-[#151875] hover:text-[#FB2E86] transition-colors"><Search size={18}/></button>
                </div>
              </div>
              <div className="mt-4 flex justify-between items-center border-b-2 border-[#EEEFFB] pb-2">
                <p className="text-[#151875] font-medium group-hover:text-[#FB2E86] transition-colors">{product.name}</p>
                <div className="flex gap-3 items-center">
                  <span className="text-[#151875] font-semibold">{product.price}</span>
                  <span className="text-[#FB2E86] line-through text-sm opacity-80">{product.oldPrice}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LatestProducts;
