import React, { useState } from "react";


const featuredProducts = [
  {
    id: 1,
    name: "Cantilever chair",
    price: 42,
    originalPrice: 60,
    image: "/images/chair1.jpg",
    discount: 30,
  },
  {
    id: 2,
    name: "Cantilever chair",
    price: 42,
    image: "../images/chair2.jpg",
  },
  {
    id: 3,
    name: "Cantilever chair",
    price: 42,
    originalPrice: 65,
    image: "../images/chair3.jpg",
  },
  {
    id: 4,
    name: "Cantilever chair",
    price: 42,
    image: "../images/chair4.jpg",
  },
];


const FeaturedProductCard = ({ product, isActive }) => {
  return (
    <div
      className={`rounded-lg overflow-hidden transition-all duration-300 ${
        isActive
          ? "bg-blue-900 text-white shadow-xl"
          : "bg-gray-50 text-gray-800"
      }`}
    >
      {/* Image */}
      <div className="relative bg-gray-100 h-56 flex items-center justify-center">
        {!isActive && (
          <div className="absolute top-4 right-4 flex gap-2">
            <button className="w-8 h-8 bg-white rounded-full">🛒</button>
            <button className="w-8 h-8 bg-white rounded-full">♥</button>
            <button className="w-8 h-8 bg-white rounded-full">🔍</button>
          </div>
        )}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain p-6"
        />
      </div>

      {/* Info */}
      <div className="p-4">
        {product.discount && (
          <span className="inline-block bg-green-400 text-white text-xs px-2 py-1 rounded mb-2">
            View Details
          </span>
        )}

        <h3
          className={`font-bold text-sm mb-2 ${
            isActive ? "text-white" : "text-pink-500"
          }`}
        >
          {product.name}
        </h3>

        <div className="flex gap-1 mb-2">
          {[1, 2, 3].map((i) => (
            <span key={i} className="text-yellow-400 text-xs">
              ★
            </span>
          ))}
        </div>

        <p className="text-xs text-gray-400 mb-2">Code : Y323201</p>

        <p
          className={`font-bold text-lg ${
            isActive ? "text-white" : "text-pink-500"
          }`}
        >
          ${product.price}.00
        </p>
      </div>
    </div>
  );
};

/* -------------------- MAIN PAGE -------------------- */

function Products() {
  const [activeCard, setActiveCard] = useState(1);

  return (
    <div className="bg-white">
      {/* FEATURED PRODUCTS */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">
            Featured Products
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => setActiveCard(product.id)}
                className="cursor-pointer"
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

export default Products;
