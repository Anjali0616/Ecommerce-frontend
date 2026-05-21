import React, { useState } from "react";
import { Link } from "react-router-dom";

function BlogSidebar() {
  const [searchTerm, setSearchTerm] = useState("");

  const categories = [
    { name: "Hobbies (14)", active: true },
    { name: "Women (21)" },
    { name: "Women (21)" },
    { name: "Women (21)" },
    { name: "Women (21)" },
    { name: "Women (21)" },
  ];

  const recentPosts = [
    {
      title: "It is a long established fact",
      date: "Aug 09 2020",
      image:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=100&h=80&fit=crop",
    },
    {
      title: "It is a long established fact",
      date: "Aug 09 2020",
      image:
        "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=100&h=80&fit=crop",
    },
    {
      title: "It is a long established fact",
      date: "Aug 09 2020",
      image:
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=100&h=80&fit=crop",
    },
    {
      title: "It is a long established fact",
      date: "Aug 09 2020",
      image:
        "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=100&h=80&fit=crop",
    },
  ];

  const saleProducts = [
    {
      name: "Elit ornare in enim mauris.",
      date: "Aug 09 2020",
      image:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=100&h=80&fit=crop",
    },
    {
      name: "Vivamus condimentum lorem.",
      date: "Aug 09 2020",
      image:
        "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=100&h=80&fit=crop",
    },
    {
      name: "Curabitur tristique arcu eu.",
      date: "Aug 09 2020",
      image:
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=100&h=80&fit=crop",
    },
  ];

  const offerProducts = [
    {
      name: "Duis lectus est.",
      price: "$12.00 - $15.00",
      image:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=80&h=80&fit=crop",
    },
    {
      name: "Sed placerat.",
      price: "$12.00 - $15.00",
      image:
        "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=80&h=80&fit=crop",
    },
    {
      name: "Netus proin.",
      price: "$12.00 - $15.00",
      image:
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=80&h=80&fit=crop",
    },
    {
      name: "Platea in.",
      price: "$12.00 - $15.00",
      image:
        "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=80&h=80&fit=crop",
    },
  ];

  const tags = [
    { name: "General", active: true },
    { name: "Atsagin" },
    { name: "Insola" },
    { name: "Suspended" },
    { name: "Suspended" },
    { name: "Suspended" },
  ];

  return (
    <aside className="space-y-10">
      {/* Search */}
      <div>
        <h3 className="text-xl font-bold text-[#151875] mb-4">Search</h3>
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search For Posts"
            className="w-full border border-gray-200 px-4 py-3 text-sm outline-none rounded-sm focus:border-[#FB2E86] transition-colors"
          />
        </div>
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-xl font-bold text-[#151875] mb-4">Categories</h3>
        <div className="grid grid-cols-2 gap-2">
          {categories.map((cat, i) => (
            <button
              key={i}
              className={`text-sm text-left px-3 py-2 rounded-sm transition-colors ${
                cat.active
                  ? "bg-[#FB2E86] text-white"
                  : "text-[#3F509E] hover:bg-[#F6F5FF] hover:text-[#FB2E86]"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Recent Posts */}
      <div>
        <h3 className="text-xl font-bold text-[#151875] mb-4">Recent Post</h3>
        <div className="space-y-4">
          {recentPosts.map((post, i) => (
            <Link
              to="/blog/1"
              key={i}
              className="flex items-center gap-3 group"
            >
              <img
                src={post.image}
                alt={post.title}
                className="w-16 h-14 rounded-sm object-cover shrink-0"
              />
              <div>
                <p className="text-sm text-[#3F509E] group-hover:text-[#FB2E86] transition-colors font-medium">
                  {post.title}
                </p>
                <p className="text-xs text-[#8A8FB9]">{post.date}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Sale Product */}
      <div>
        <h3 className="text-xl font-bold text-[#151875] mb-4">Sale Product</h3>
        <div className="space-y-4">
          {saleProducts.map((product, i) => (
            <div key={i} className="flex items-center gap-3 group cursor-pointer">
              <img
                src={product.image}
                alt={product.name}
                className="w-16 h-14 rounded-sm object-cover shrink-0"
              />
              <div>
                <p className="text-sm text-[#3F509E] group-hover:text-[#FB2E86] transition-colors font-medium">
                  {product.name}
                </p>
                <p className="text-xs text-[#8A8FB9]">{product.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Offer Product */}
      <div>
        <h3 className="text-xl font-bold text-[#151875] mb-4">
          Offer product
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {offerProducts.map((product, i) => (
            <div
              key={i}
              className="text-center group cursor-pointer"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-20 rounded-sm object-cover mb-2"
              />
              <p className="text-xs text-[#151875] font-medium group-hover:text-[#FB2E86] transition-colors">
                {product.name}
              </p>
              <p className="text-xs text-[#8A8FB9]">{product.price}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Follow */}
      <div>
        <h3 className="text-xl font-bold text-[#151875] mb-4">Follow</h3>
        <div className="flex items-center gap-3">
          <a
            href="#"
            className="w-8 h-8 rounded-full bg-[#5625DF] text-white flex items-center justify-center hover:bg-[#FB2E86] transition-colors text-xs"
          >
            f
          </a>
          <a
            href="#"
            className="w-8 h-8 rounded-full bg-[#FF27B7] text-white flex items-center justify-center hover:bg-[#FB2E86] transition-colors text-xs"
          >
            in
          </a>
          <a
            href="#"
            className="w-8 h-8 rounded-full bg-[#37DAF3] text-white flex items-center justify-center hover:bg-[#FB2E86] transition-colors text-xs"
          >
            tw
          </a>
          <a
            href="#"
            className="w-8 h-8 rounded-full bg-[#FE5B6E] text-white flex items-center justify-center hover:bg-[#FB2E86] transition-colors text-xs"
          >
            ig
          </a>
        </div>
      </div>

      {/* Tags */}
      <div>
        <h3 className="text-xl font-bold text-[#151875] mb-4">Tags</h3>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, i) => (
            <button
              key={i}
              className={`text-sm px-3 py-1 transition-colors underline underline-offset-2 ${
                tag.active
                  ? "text-[#FB2E86]"
                  : "text-[#151875] hover:text-[#FB2E86]"
              }`}
            >
              {tag.name}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}

export default BlogSidebar;
