import React, { useState } from "react";
import PageBanner from "../component/PageBanner";
import Footer from "./Footer";
import aboutImg from "../images/about-business.png";

function AboutPage() {
  const features = [
    {
      icon: "🚚",
      iconBg: "bg-white",
      title: "Free Delivery",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida.",
    },
    {
      icon: "💰",
      iconBg: "bg-white",
      title: "100% Cash Back",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida.",
    },
    {
      icon: "🏆",
      iconBg: "bg-white",
      title: "Quality Product",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida.",
    },
    {
      icon: "📞",
      iconBg: "bg-white",
      title: "24/7 Support",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida.",
    },
  ];

  const testimonials = [
    {
      name: "Selina Gomez",
      role: "CEO At Webecy Digital",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Non duis ultrices quam vel dui sollicitudin aliquet id arcu. Nam vitae a enim nunc, sed sapien egestas ac nam. Tristique ultrices dolor aliquam lacus volutpat praesent.",
    },
    {
      name: "John Smith",
      role: "CTO At Tech Corp",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Non duis ultrices quam vel dui sollicitudin aliquet id arcu. Nam vitae a enim nunc, sed sapien egestas ac nam. Tristique ultrices dolor aliquam lacus volutpat praesent.",
    },
    {
      name: "Maria Garcia",
      role: "Designer At Creative",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Non duis ultrices quam vel dui sollicitudin aliquet id arcu. Nam vitae a enim nunc, sed sapien egestas ac nam. Tristique ultrices dolor aliquam lacus volutpat praesent.",
    },
  ];

  const [activeTestimonial, setActiveTestimonial] = useState(0);

  return (
    <div>
      <PageBanner
        title="About Us"
        breadcrumbs={[
          { name: "Home", link: "/" },
          { name: "Pages", link: "/" },
          { name: "About Us" },
        ]}
      />

      {/* About Business Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Image */}
            <div className="w-full lg:w-1/2">
              <div className="relative rounded-md overflow-hidden shadow-xl">
                <img
                  src={aboutImg}
                  alt="About our business"
                  className="w-full h-[400px] object-cover rounded-md"
                />
                <div className="absolute inset-0 bg-blue-600/20 rounded-md"></div>
              </div>
            </div>

            {/* Content */}
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl font-bold text-[#151875] mb-6 leading-snug">
                Know About Our Ecomerce <br /> Business, History
              </h2>
              <p className="text-[#8A8FB9] leading-relaxed mb-8">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mattis
                neque ultrices mattis aliquam, malesuada diam est. Malesuada sem
                tristique amet erat vitae eget dolor lobortis. Accumsan faucibus
                vitae lobortis quis bibendum quam.
              </p>
              <button className="bg-[#FB2E86] text-white px-8 py-3 rounded-sm font-medium hover:bg-[#e02a78] transition-all duration-300 shadow-md hover:shadow-xl active:scale-95">
                Contact us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Our Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-[#151875] mb-16">
            Our Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-white shadow-md hover:shadow-2xl rounded-md p-8 text-center transition-all duration-500 hover:-translate-y-2"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#F6F7FB] flex items-center justify-center text-3xl group-hover:bg-[#FF9100] group-hover:scale-110 transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-[#151875] text-lg mb-3">
                  {feature.title}
                </h3>
                <p className="text-[#8A8FB9] text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-20 bg-[#FBFBFF]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-[#151875] mb-12">
            Our Client Say!
          </h2>

          {/* Avatars */}
          <div className="flex justify-center items-center gap-4 mb-8">
            {testimonials.map((t, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                className={`w-14 h-14 rounded-full overflow-hidden border-2 transition-all duration-300 ${
                  activeTestimonial === i
                    ? "border-[#FB2E86] scale-110 shadow-lg"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>

          {/* Active testimonial info */}
          <h3 className="text-xl font-bold text-[#151875] mb-1">
            {testimonials[activeTestimonial].name}
          </h3>
          <p className="text-[#8A8FB9] text-sm mb-8">
            {testimonials[activeTestimonial].role}
          </p>

          <p className="text-[#8A8FB9] leading-relaxed max-w-2xl mx-auto mb-8">
            {testimonials[activeTestimonial].text}
          </p>

          {/* Dots */}
          <div className="flex justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                className={`w-5 h-1.5 rounded-full transition-all duration-300 ${
                  activeTestimonial === i
                    ? "bg-[#FB2E86] w-8"
                    : "bg-[#FF9100]/50"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default AboutPage;
