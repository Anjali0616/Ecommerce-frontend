import React from "react";
import { Link } from "react-router-dom";
import pic5 from "../../images/pic5.png";
import pic6 from "../../images/pic6.jpg";
import pic4 from "../../images/pic4.png";

function LatestBlog() {
  const blogs = [
    {
      id: 1,
      author: "SaberAli",
      date: "21 August 2020",
      title: "Top Essential Trends in 2021",
      desc: "More off this less hello saance lively he door cre far in the goodness luckily now so far.",
      image: pic5,
    },
    {
      id: 2,
      author: "Surfauxion",
      date: "21 August 2020",
      title: "Top Essential Trends in 2021",
      desc: "More off this less hello saance lively he door cre far in the goodness luckily now so far.",
      image: pic6,
    },
    {
      id: 3,
      author: "SaberAli",
      date: "21 August 2020",
      title: "Top Essential Trends in 2021",
      desc: "More off this less hello saance lively he door cre far in the goodness luckily now so far.",
      image: pic4,
    },
  ];

  return (
    <section className="py-20 bg-white">
      <h2 className="text-3xl md:text-4xl text-center font-bold mb-16 text-[#151875]">
        Latest Blog
      </h2>

      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="group bg-white rounded-md shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden"
          >
            {/* Blog Image */}
            <div className="overflow-hidden h-56">
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            {/* Blog Content */}
            <div className="p-6">
              {/* Author & Date */}
              <div className="flex items-center gap-6 mb-4 text-sm">
                <span className="flex items-center gap-1 text-[#151875]">
                  <span className="text-[#FB2E86]">✏️</span> {blog.author}
                </span>
                <span className="flex items-center gap-1 text-[#151875]">
                  <span className="text-[#FFA454]">📅</span> {blog.date}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-[#151875] mb-3 group-hover:text-[#FB2E86] transition-colors">
                {blog.title}
              </h3>

              {/* Description */}
              <p className="text-[#8A8FB9] text-sm leading-relaxed mb-5">
                {blog.desc}
              </p>

              {/* Read More */}
              <Link
                to={`/blog/${blog.id}`}
                className="text-[#151875] font-medium text-sm hover:text-[#FB2E86] transition-colors inline-flex items-center gap-1 border-b border-[#151875] hover:border-[#FB2E86] pb-0.5"
              >
                Read More →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default LatestBlog;
