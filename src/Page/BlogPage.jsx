import React, { useState } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../component/PageBanner";
import BlogSidebar from "../component/BlogSidebar";
import Footer from "./Footer";

function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80",
      author: "Surf Flavor",
      date: "Aug 09 2020",
      title: "Mauris at orci non vulputate diam tincidunt nec.",
      excerpt:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Velit facilisis quis auctor pretium ipsum, eu rutrum. Condimentum eu malesuada vitae ultrices in in neque, porta dignissim.",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=800&q=80",
      author: "Surf Flavor",
      date: "Aug 09 2020",
      title: "Aenean vitae in aliquam ultrices lectus. Etiam.",
      excerpt:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Velit facilisis quis auctor pretium ipsum, eu rutrum. Condimentum eu malesuada vitae ultrices in in neque, porta dignissim.",
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&q=80",
      author: "Surf Flavor",
      date: "Aug 09 2020",
      title: "Sit nam congue feugiat nisl, mauris amet nisi.",
      excerpt:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Velit facilisis quis auctor pretium ipsum, eu rutrum. Condimentum eu malesuada vitae ultrices in in neque, porta dignissim.",
    },
  ];

  return (
    <div>
      <PageBanner
        title="Blog Page"
        breadcrumbs={[
          { name: "Home", link: "/" },
          { name: "Pages", link: "/" },
          { name: "Blog Page" },
        ]}
      />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Blog Posts */}
            <div className="lg:col-span-2 space-y-12">
              {blogPosts.map((post) => (
                <article key={post.id} className="group">
                  {/* Blog Image */}
                  <div className="overflow-hidden rounded-md">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-[350px] object-cover rounded-md transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Meta */}
                  <div className="flex items-center gap-6 mt-6 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="bg-[#FB2E86] text-white text-xs px-3 py-1 rounded-sm font-medium">
                        {post.author}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="bg-[#FFB265] text-white text-xs px-3 py-1 rounded-sm font-medium">
                        {post.date}
                      </span>
                    </div>
                  </div>

                  {/* Title */}
                  <h2 className="text-2xl font-bold text-[#151875] mb-4 group-hover:text-[#FB2E86] transition-colors">
                    {post.title}
                  </h2>

                  {/* Excerpt */}
                  <p className="text-[#8A8FB9] leading-relaxed mb-6">
                    {post.excerpt}
                  </p>

                  {/* Read More */}
                  <Link
                    to={`/blog/${post.id}`}
                    className="text-[#151875] font-medium hover:text-[#FB2E86] transition-colors inline-flex items-center gap-1 border-b border-[#151875] hover:border-[#FB2E86] pb-1"
                  >
                    Read More→
                  </Link>
                </article>
              ))}

              {/* Pagination */}
              <div className="flex justify-center items-center gap-3 pt-8">
                {[1, 2, 3, 4].map((page) => (
                  <button
                    key={page}
                    className={`w-8 h-8 rounded-sm text-sm font-medium transition-all duration-300 ${
                      page === 1
                        ? "bg-[#FB2E86] text-white"
                        : "bg-[#E0D3F5] text-[#8A8FB9] hover:bg-[#FB2E86] hover:text-white"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <BlogSidebar />
          </div>
        </div>
      </section>

      {/* Brand Logos */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex justify-center items-center gap-12 md:gap-20 flex-wrap opacity-40 grayscale">
            {["Fashion LIVE", "Nicolas", "Starter", "Moments", "Excellence", "jastin"].map((b, i) => (
              <span key={i} className="text-xl md:text-2xl font-bold text-gray-600 italic font-serif">
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default BlogPage;
