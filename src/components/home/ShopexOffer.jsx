import React from "react";

function ShopexOffer() {
  const offers = [
    {
      icon: "🚚",
      title: "24/7 Support",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida.",
      color: "from-blue-100 to-blue-50",
    },
    {
      icon: "💰",
      title: "24/7 Support",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida.",
      color: "from-pink-100 to-pink-50",
    },
    {
      icon: "🏆",
      title: "24/7 Support",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida.",
      color: "from-blue-100 to-blue-50",
    },
    {
      icon: "💳",
      title: "24/7 Support",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida.",
      color: "from-purple-100 to-purple-50",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <h2 className="text-3xl md:text-4xl text-center font-bold mb-16 text-[#151875]">
        What Shopex Offer!
      </h2>

      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
        {offers.map((item, index) => (
          <div
            key={index}
            className="group bg-white p-8 shadow-md hover:shadow-2xl rounded-md text-center transition-all duration-500 hover:-translate-y-2"
          >
            {/* Icon */}
            <div className={`w-16 h-16 mx-auto mb-5 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300`}>
              {item.icon}
            </div>

            <h3 className="font-bold text-[#151875] text-lg mb-3">
              {item.title}
            </h3>
            <p className="text-sm text-[#8A8FB9] leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ShopexOffer;
