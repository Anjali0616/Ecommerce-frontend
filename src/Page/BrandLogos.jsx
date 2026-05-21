import React from "react";

function BrandLogos() {
  const brands = [
    { name: "Fashion LIVE", font: "italic" },
    { name: "Nicolas", font: "serif" },
    { name: "Starter", font: "sans" },
    { name: "Moments", font: "serif" },
    { name: "Excellence", font: "italic" },
    { name: "jastin", font: "serif" },
  ];

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex justify-center items-center gap-12 md:gap-20 flex-wrap opacity-40 grayscale">
          {brands.map((brand, i) => (
            <span
              key={i}
              className={`text-xl md:text-2xl font-bold text-gray-600 hover:text-[#151875] hover:opacity-100 transition-all duration-300 cursor-pointer ${
                brand.font === "italic"
                  ? "italic font-serif"
                  : brand.font === "serif"
                  ? "font-serif"
                  : ""
              }`}
            >
              {brand.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BrandLogos;
