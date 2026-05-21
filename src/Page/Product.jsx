import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import axios from "axios";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function ProductSlider() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://jsonplaceholder.typicode.com/posts?_limit=5"); // fetch multiple posts
        // Transform the JSON data to match your product fields
        const fakeProducts = res.data.map((item, index) => ({
          _id: item.id,
          title: item.title,
          description: item.body,
          price: Math.floor(Math.random() * 100) + 20, // random price for testing
          image: "https://via.placeholder.com/150", // placeholder image
        }));
        setProducts(fakeProducts);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    speed: 600,
    autoplaySpeed: 3000,
    customPaging: () => <div className="w-6 h-1.5 bg-pink-400 rounded-full"></div>,
    dotsClass: "slick-dots !-bottom-10",
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        {products.length === 0 ? (
          <p className="text-center">Loading products...</p>
        ) : (
          <Slider {...settings}>
            {products.map((item) => (
              <div key={item._id} className="px-3">
                {/* Card */}
                <div className="group rounded-xl bg-white shadow-md">
                  {/* Image */}
                  <div className="pt-10 flex justify-center bg-gray-50">
                    <img
                      src={item.image || "/placeholder.png"}
                      alt={item.title}
                      className="h-32 object-contain"
                    />
                  </div>

                  {/* Text Area */}
                  <div className="mt-6 pb-6 text-center rounded-b-xl transition-all duration-300 group-hover:bg-indigo-700">
                    <h3 className="font-semibold text-pink-500">{item.title}</h3>
                    <p className="text-sm text-gray-500 group-hover:text-gray-200">
                      {item.description}
                    </p>
                    <p className="font-semibold group-hover:text-white">${item.price}</p>

                    <button className="mt-4 px-4 py-2 text-sm rounded-md bg-green-500 text-white opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        )}
      </div>
    </section>
  );
}

export default ProductSlider;
