import React from "react";
import { Link, useParams } from "react-router-dom";
import PageBanner from "../components/layout/PageBanner";
import BlogSidebar from "../components/blog/BlogSidebar";
import BrandLogos from "../components/layout/BrandLogos";
import Footer from "../components/layout/Footer";
import { FaFacebookF, FaPinterestP, FaTwitter, FaInstagram } from "react-icons/fa";

function SingleBlogPage() {
  const { id } = useParams();

  return (
    <div>
      <PageBanner title="Single Blog" breadcrumbs={[{ name: "Home", link: "/" }, { name: "Pages", link: "/" }, { name: "Single Blog" }]} />
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <div className="overflow-hidden rounded-md mb-6"><img src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80" alt="Blog" className="w-full h-[350px] object-cover rounded-md" /></div>
              <div className="flex items-center gap-6 mb-4">
                <span className="bg-[#FB2E86] text-white text-xs px-3 py-1 rounded-sm font-medium">Surf Flavor</span>
                <span className="bg-[#FFB265] text-white text-xs px-3 py-1 rounded-sm font-medium">Aug 09 2020</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-[#151875] mb-6">Mauris at orci non vulputate diam tincidunt nec.</h1>
              <p className="text-[#8A8FB9] leading-relaxed mb-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Velit dapibus est, nunc, montes, lacus consequat integer viverra. Sit morbi etiam quam rhoncus. Velit in arcu platea donec vitae ante posuere malesuada.</p>
              <blockquote className="bg-[#FAFAFB] border-l-4 border-[#FB2E86] p-6 my-8 rounded-r-md"><p className="text-[#969CB4] italic leading-relaxed">"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Commodo dictum sapien, amet, consequat totor."</p></blockquote>
              <div className="grid grid-cols-2 gap-4 my-8">
                <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=300&fit=crop" alt="Gallery 1" className="w-full h-48 object-cover rounded-md hover:scale-105 transition-transform duration-300" />
                <img src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=400&h=300&fit=crop" alt="Gallery 2" className="w-full h-48 object-cover rounded-md hover:scale-105 transition-transform duration-300" />
              </div>
              <p className="text-[#8A8FB9] leading-relaxed mb-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit. At vero eos et accusamus et iusto odio dignissimos ducimus, qui blanditiis praesentium voluptatum deleniti atque corrupti.</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-10">
                {["Quam sed","Tristique sed","A donec","Metus id"].map((name, i) => (
                  <div key={i} className="text-center group cursor-pointer">
                    <img src={`https://images.unsplash.com/photo-155504146${i}a-a586c61ea9bc?w=200&h=200&fit=crop`} alt={name} className="w-full h-32 object-cover rounded-md mb-2 group-hover:shadow-lg transition-shadow bg-gray-100" />
                    <p className="text-sm text-[#151875] font-medium">{name}</p><p className="text-xs text-[#8A8FB9]">$32.00</p>
                  </div>
                ))}
              </div>
              <p className="text-[#8A8FB9] leading-relaxed mb-8">Sed ut perspiciatis, unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam eaque ipsa, quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt, explicabo.</p>
              <div className="flex items-center gap-3 mb-10">
                <a href="#" className="w-8 h-8 rounded-full bg-[#5625DF] text-white flex items-center justify-center hover:opacity-80 transition-opacity"><FaFacebookF size={13}/></a>
                <a href="#" className="w-8 h-8 rounded-full bg-[#FF27B7] text-white flex items-center justify-center hover:opacity-80 transition-opacity"><FaPinterestP size={13}/></a>
                <a href="#" className="w-8 h-8 rounded-full bg-[#37DAF3] text-white flex items-center justify-center hover:opacity-80 transition-opacity"><FaTwitter size={13}/></a>
                <a href="#" className="w-8 h-8 rounded-full bg-[#FE5B6E] text-white flex items-center justify-center hover:opacity-80 transition-opacity"><FaInstagram size={13}/></a>
              </div>
              <div className="flex justify-between items-center border-t border-b border-gray-200 py-4 mb-10">
                <Link to="/blog" className="text-[#8A8FB9] hover:text-[#FB2E86] transition-colors text-sm">← Previous Post</Link>
                <Link to="/blog" className="text-[#8A8FB9] hover:text-[#FB2E86] transition-colors text-sm">Next Post →</Link>
              </div>
              <div className="space-y-6 mb-10">
                <div className="flex gap-4 bg-[#FAFAFB] p-5 rounded-md">
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop&crop=face" alt="commenter" className="w-14 h-14 rounded-full object-cover shrink-0" />
                  <div><h4 className="text-[#151875] font-bold text-sm mb-2">You</h4><p className="text-[#8A8FB9] text-sm leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit. At in vitae rutrum vulputate consectetur.</p></div>
                </div>
              </div>
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <input type="text" placeholder="Your Name*" className="border border-gray-200 px-4 py-3 text-sm outline-none rounded-sm focus:border-[#FB2E86] transition-colors" />
                  <input type="email" placeholder="Write Your Email*" className="border border-gray-200 px-4 py-3 text-sm outline-none rounded-sm focus:border-[#FB2E86] transition-colors" />
                </div>
                <textarea placeholder="Write your comment*" rows={5} className="w-full border border-gray-200 px-4 py-3 text-sm outline-none rounded-sm resize-none mb-2 focus:border-[#FB2E86] transition-colors" />
                <div className="flex items-center gap-2 mb-6"><input type="checkbox" id="save-info" className="accent-[#FB2E86]" /><label htmlFor="save-info" className="text-[#8A8FB9] text-xs">Save my name, email for the next comment.</label></div>
                <button className="w-full bg-[#FB2E86] text-white py-3 rounded-sm font-medium hover:bg-[#e02a78] transition-all duration-300 shadow-md">Continue Shipping</button>
              </div>
            </div>
            <BlogSidebar />
          </div>
        </div>
      </section>
      <BrandLogos />
      <Footer />
    </div>
  );
}

export default SingleBlogPage;
