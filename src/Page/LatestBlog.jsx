import React from "react";

function LatestBlog() {
  return (
    <section className="py-20 bg-gray-50">

      <h2 className="text-3xl text-center font-bold mb-12">
        Latest Blog
      </h2>

      <div className="container mx-auto grid grid-cols-3 gap-8">

        {[1,2,3].map((item)=>(
          <div key={item} className="bg-white shadow p-6">
            <h3 className="font-semibold">
              Top Essential Trends in 2021
            </h3>

            <p className="text-gray-500 mt-3 text-sm">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>

            <button className="text-pink-500 mt-4">
              Read More
            </button>
          </div>
        ))}

      </div>

    </section>
  );
}

export default LatestBlog;