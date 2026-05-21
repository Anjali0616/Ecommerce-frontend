import React from "react";

function Newsletter() {
  return (
    <section
      className="py-24 bg-cover bg-center bg-no-repeat relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#F2F0FF]/90"></div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-[#151875] mb-6">
          Get Latest Update By Subscribe <br /> Our Newsletter
        </h2>
        <button className="bg-[#FB2E86] text-white px-10 py-3 rounded-sm font-medium hover:bg-[#e02a78] transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95">
          Shop Now
        </button>
      </div>
    </section>
  );
}

export default Newsletter;
