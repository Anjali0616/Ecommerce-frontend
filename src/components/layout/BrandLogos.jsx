import React from "react";

function BrandLogos() {
  const brands = ["Fashion LIVE", "Nicolas", "Starter", "Mestonix", "Excellence", "jastin"];
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex justify-center items-center gap-12 md:gap-20 flex-wrap opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
          {brands.map((brand, i) => (
            <span key={i} className="text-xl md:text-2xl font-bold text-gray-600 hover:text-[#151875] hover:opacity-100 transition-all duration-300 cursor-pointer italic font-serif">
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BrandLogos;
