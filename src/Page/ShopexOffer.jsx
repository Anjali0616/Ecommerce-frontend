import React from "react";

function ShopexOffer() {
  return (
    <section className="py-20 bg-gray-50">

      <h2 className="text-3xl text-center font-bold mb-12">
        What Shopex Offer!
      </h2>

      <div className="container mx-auto grid grid-cols-4 gap-6 text-center">

        {[1,2,3,4].map((item)=>(
          <div key={item} className="bg-white p-8 shadow">
            <h3 className="font-semibold">24/7 Support</h3>
            <p className="text-sm text-gray-500 mt-2">
              Lorem ipsum dolor sit amet
            </p>
          </div>
        ))}

      </div>

    </section>
  );
}

export default ShopexOffer;