import React, { useState } from "react";
import Slider from "react-slick";
import sofaImg from "../images/sofa.png";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      subtitle: "Best Furniture For Your Castle...",
      title: "New Furniture Collection Trends in 2020",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Magna in est adipiscing in phasellus non in justo.",
      img: sofaImg,
    },
  ];

  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    autoplay: true,
    speed: 700,
    autoplaySpeed: 3500,
    beforeChange: (_, next) => setActiveSlide(next),
    customPaging: () => (
      <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
    ),
    dotsClass: "slick-dots !bottom-8",
  };

  return (
    <section className="bg-gradient-to-b from-[#F2F0FF] to-[#FFF5F9] overflow-hidden py-12">
      <div className="container mx-auto px-6">
        <Slider {...settings}>
          {slides.map((slide, index) => (
            <div key={index}>
              <div className="grid grid-cols-1 md:grid-cols-2 min-h-[550px] items-center gap-12">

                {/* LEFT CONTENT */}
                <div className="flex flex-col justify-center">
                  <p className="text-pink-500 font-bold text-sm mb-2 uppercase tracking-wide">
                    {slide.subtitle}
                  </p>

                  <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                    {slide.title}
                  </h1>

                  <p className="text-gray-600 text-base leading-relaxed mb-8 max-w-lg">
                    {slide.desc}
                  </p>

                  <div>
                    <button className="bg-pink-500 hover:bg-pink-600 text-white font-semibold px-8 py-3 rounded-md transition duration-300">
                      Shop Now
                    </button>
                  </div>
                </div>

                {/* RIGHT IMAGE WITH BADGE */}
                <div className="relative flex justify-center items-center">
                  {/* 50% OFF BADGE */}
                  <div className="absolute top-8 right-8 w-24 h-24 bg-cyan-400 rounded-full flex items-center justify-center shadow-lg z-10">
                    <div className="text-center">
                      <p className="text-white font-bold text-2xl">50%</p>
                      <p className="text-white text-xs font-semibold">OFF</p>
                    </div>
                  </div>

                  {/* FURNITURE IMAGE */}
                  <div className="flex justify-center">
                    <img
                      src={slide.img}
                      alt="furniture"
                      className="max-w-[380px] md:max-w-[480px] w-full object-contain"
                    />
                  </div>
                </div>

              </div>
            </div>
          ))}
        </Slider>
      </div>

    </section>
  );
}

export default Hero;
