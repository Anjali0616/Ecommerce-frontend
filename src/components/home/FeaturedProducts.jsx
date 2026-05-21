import React, { useState } from "react";

const featuredProducts = [
  { id: 1, name: "Cantilever chair", price: 42, originalPrice: 60, image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=300&h=300&fit=crop", discount: 30 },
  { id: 2, name: "Cantilever chair", price: 42, image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=300&h=300&fit=crop" },
  { id: 3, name: "Cantilever chair", price: 42, originalPrice: 65, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&h=300&fit=crop" },
  { id: 4, name: "Cantilever chair", price: 42, image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=300&h=300&fit=crop" },
];

const FeaturedProductCard = ({ product, isActive }) => {
  return (
    <div
      className={`rounded-lg overflow-hidden transition-all duration-300 
      ${
        isActive
          ? "bg-[#2F1AC4] text-white shadow-xl"
          : "bg-white text-gray-800 hover:bg-[#2F1AC4] hover:text-white hover:shadow-xl"
      }`}
    >
      <div className="relative bg-[#F6F7FB] h-56 flex items-center justify-center">
        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="w-8 h-8 bg-white rounded-full shadow text-xs">🛒</button>
          <button className="w-8 h-8 bg-white rounded-full shadow text-xs">♥</button>
          <button className="w-8 h-8 bg-white rounded-full shadow text-xs">🔍</button>
        </div>

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain p-6"
        />
      </div>

      <div className="p-4 text-center">
        {product.discount && (
          <span className="inline-block bg-green-400 text-white text-xs px-2 py-1 rounded mb-2">
            View Details
          </span>
        )}

        <h3
          className={`font-bold text-sm mb-2 ${
            isActive ? "text-white" : "text-[#FB2E86] group-hover:text-white"
          }`}
        >
          {product.name}
        </h3>

        <div className="flex gap-1 justify-center mb-2">
          {[1, 2, 3].map((i) => (
            <span
              key={i}
              className="w-2 h-2 rounded-full bg-[#DE9034] inline-block"
            ></span>
          ))}
        </div>

        <p className={`text-xs mb-2 ${isActive ? "text-white" : "text-[#8A8FB9] group-hover:text-white"}`}>
          Code : Y323201
        </p>

        <p
          className={`font-bold text-lg ${
            isActive ? "text-white" : "text-[#151875] group-hover:text-white"
          }`}
        >
          ${product.price}.00
        </p>
      </div>
    </div>
  );
};

function FeaturedProducts() {
  const [activeCard, setActiveCard] = useState(null); // no default blue card

  return (
    <div className="bg-white">
      <section className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 text-[#151875]">
            Featured Products
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => setActiveCard(product.id)}
                className="cursor-pointer group"
              >
                <FeaturedProductCard
                  product={product}
                  isActive={activeCard === product.id}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default FeaturedProducts;