import React from "react";
import { Link, useParams } from "react-router-dom";
import PageBanner from "../component/PageBanner";
import BlogSidebar from "../component/BlogSidebar";
import Footer from "./Footer";
import { FaFacebookF, FaPinterestP, FaTwitter, FaInstagram } from "react-icons/fa";

function SingleBlogPage() {
  const { id } = useParams();

  const post = {
    id: id || 1,
    image:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80",
    author: "Surf Flavor",
    date: "Aug 09 2020",
    title: "Mauris at orci non vulputate diam tincidunt nec.",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Velit dapibus est, nunc, montes, lacus consequat integer viverra. Sit morbi etiam quam rhoncus. Velit in arcu platea donec vitae ante posuere malesuada. Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "At vero eos et accusamus et iusto odio dignissimos ducimus, qui blanditiis praesentium voluptatum deleniti atque corrupti, quos dolores et quas molestias excepturi sint, obcaecati cupiditate non provident, similique sunt in culpa, qui officia deserunt mollitia animi, id est laborum et dolorum fuga.",
    ],
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Commodo dictum sapien, amet, consequat totor. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Commodo dictum sapien, amet, consequat.",
    galleryImages: [
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=400&h=300&fit=crop",
    ],
    productImages: [
      {
        img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=200&h=200&fit=crop",
        name: "Quam sed",
        price: "$32.00",
      },
      {
        img: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=200&h=200&fit=crop",
        name: "Tristique sed",
        price: "$32.00",
      },
      {
        img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=200&h=200&fit=crop",
        name: "A donec",
        price: "$32.00",
      },
      {
        img: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=200&h=200&fit=crop",
        name: "Metus id",
        price: "$32.00",
      },
    ],
  };

  const comments = [
    {
      name: "You",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop&crop=face",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. At in vitae rutrum vulputate consectetur.",
    },
  ];

  return (
    <div>
      <PageBanner
        title="Single Blog"
        breadcrumbs={[
          { name: "Home", link: "/" },
          { name: "Pages", link: "/" },
          { name: "Single Blog" },
        ]}
      />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Featured Image */}
              <div className="overflow-hidden rounded-md mb-6">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-[350px] object-cover rounded-md"
                />
              </div>

              {/* Meta */}
              <div className="flex items-center gap-6 mb-4">
                <span className="bg-[#FB2E86] text-white text-xs px-3 py-1 rounded-sm font-medium">
                  {post.author}
                </span>
                <span className="bg-[#FFB265] text-white text-xs px-3 py-1 rounded-sm font-medium">
                  {post.date}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-2xl md:text-3xl font-bold text-[#151875] mb-6">
                {post.title}
              </h1>

              {/* Content */}
              {post.content.map((para, i) => (
                <p key={i} className="text-[#8A8FB9] leading-relaxed mb-6">
                  {para}
                </p>
              ))}

              {/* Quote */}
              <blockquote className="bg-[#FAFAFB] border-l-4 border-[#FB2E86] p-6 my-8 rounded-r-md">
                <p className="text-[#969CB4] italic leading-relaxed">
                  "{post.quote}"
                </p>
              </blockquote>

              {/* Gallery */}
              <div className="grid grid-cols-2 gap-4 my-8">
                {post.galleryImages.map((img, i) => (
                  <div key={i} className="overflow-hidden rounded-md">
                    <img
                      src={img}
                      alt={`Gallery ${i + 1}`}
                      className="w-full h-48 object-cover rounded-md hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>

              {/* More content */}
              <p className="text-[#8A8FB9] leading-relaxed mb-6">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Velit
                dapibus est, nunc, montes, lacus consequat integer viverra. Sit
                morbi etiam quam rhoncus. Velit in arcu platea donec vitae ante
                posuere malesuada. At vero eos et accusamus et iusto odio dignissimos.
              </p>

              {/* Product images in post */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-10">
                {post.productImages.map((product, i) => (
                  <div key={i} className="text-center group cursor-pointer">
                    <img
                      src={product.img}
                      alt={product.name}
                      className="w-full h-32 object-cover rounded-md mb-2 group-hover:shadow-lg transition-shadow"
                    />
                    <p className="text-sm text-[#151875] font-medium">
                      {product.name}
                    </p>
                    <p className="text-xs text-[#8A8FB9]">{product.price}</p>
                  </div>
                ))}
              </div>

              {/* Final content */}
              <p className="text-[#8A8FB9] leading-relaxed mb-6">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Velit
                dapibus est, nunc, montes, lacus consequat integer viverra. Sit
                morbi etiam quam rhoncus. At vero eos et accusamus et iusto odio
                dignissimos ducimus, qui blanditiis praesentium voluptatum
                deleniti atque corrupti, quos dolores et quas molestias excepturi
                sint, obcaecati cupiditate non provident.
              </p>
              <p className="text-[#8A8FB9] leading-relaxed mb-8">
                Sed ut perspiciatis, unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium, totam rem aperiam eaque ipsa,
                quae ab illo inventore veritatis et quasi architecto beatae vitae
                dicta sunt, explicabo. Nemo enim ipsam voluptatem, quia voluptas
                sit, aspernatur aut odit aut fugit, sed quia consequuntur magni
                dolores eos.
              </p>

              {/* Social Share */}
              <div className="flex items-center gap-3 mb-10">
                <a
                  href="#"
                  className="w-8 h-8 rounded-full bg-[#5625DF] text-white flex items-center justify-center hover:opacity-80 transition-opacity"
                >
                  <FaFacebookF size={13} />
                </a>
                <a
                  href="#"
                  className="w-8 h-8 rounded-full bg-[#FF27B7] text-white flex items-center justify-center hover:opacity-80 transition-opacity"
                >
                  <FaPinterestP size={13} />
                </a>
                <a
                  href="#"
                  className="w-8 h-8 rounded-full bg-[#37DAF3] text-white flex items-center justify-center hover:opacity-80 transition-opacity"
                >
                  <FaTwitter size={13} />
                </a>
                <a
                  href="#"
                  className="w-8 h-8 rounded-full bg-[#FE5B6E] text-white flex items-center justify-center hover:opacity-80 transition-opacity"
                >
                  <FaInstagram size={13} />
                </a>
              </div>

              {/* Prev / Next Navigation */}
              <div className="flex justify-between items-center border-t border-b border-gray-200 py-4 mb-10">
                <Link
                  to="/blog"
                  className="text-[#8A8FB9] hover:text-[#FB2E86] transition-colors text-sm"
                >
                  ← Previous Post
                </Link>
                <Link
                  to="/blog"
                  className="text-[#8A8FB9] hover:text-[#FB2E86] transition-colors text-sm"
                >
                  Next Post →
                </Link>
              </div>

              {/* Comments */}
              <div className="space-y-6 mb-10">
                {comments.map((comment, i) => (
                  <div
                    key={i}
                    className="flex gap-4 bg-[#FAFAFB] p-5 rounded-md"
                  >
                    <img
                      src={comment.image}
                      alt={comment.name}
                      className="w-14 h-14 rounded-full object-cover shrink-0"
                    />
                    <div>
                      <h4 className="text-[#151875] font-bold text-sm mb-2">
                        {comment.name}
                      </h4>
                      <p className="text-[#8A8FB9] text-sm leading-relaxed">
                        {comment.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Comment Form */}
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <input
                    type="text"
                    placeholder="Your Name*"
                    className="border border-gray-200 px-4 py-3 text-sm outline-none rounded-sm focus:border-[#FB2E86] transition-colors"
                  />
                  <input
                    type="email"
                    placeholder="Write Your Email*"
                    className="border border-gray-200 px-4 py-3 text-sm outline-none rounded-sm focus:border-[#FB2E86] transition-colors"
                  />
                </div>
                <textarea
                  placeholder="Write your comment*"
                  rows={5}
                  className="w-full border border-gray-200 px-4 py-3 text-sm outline-none rounded-sm resize-none mb-2 focus:border-[#FB2E86] transition-colors"
                />
                <div className="flex items-center gap-2 mb-6">
                  <input type="checkbox" id="save-info" className="accent-[#FB2E86]" />
                  <label
                    htmlFor="save-info"
                    className="text-[#8A8FB9] text-xs"
                  >
                    Save my name, email, address, and website, for the next
                    comment.
                  </label>
                </div>
                <button className="w-full bg-[#FB2E86] text-white py-3 rounded-sm font-medium hover:bg-[#e02a78] transition-all duration-300 shadow-md">
                  Continue Shipping
                </button>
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

export default SingleBlogPage;
