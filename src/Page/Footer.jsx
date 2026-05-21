import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer>
      {/* Main Footer */}
      <div className="bg-[#EEEFFB] py-16">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand + Email */}
          <div>
            <h2 className="text-[28px] font-bold text-[#0D0E43] mb-6">
              Hekto
            </h2>
            <div className="flex mb-6">
              <input
                type="email"
                placeholder="Enter Email Address"
                className="bg-white px-4 py-3 text-sm text-gray-500 outline-none border border-gray-200 w-full max-w-[220px]"
              />
              <button className="bg-[#FB2E86] text-white px-5 py-3 text-sm font-medium hover:bg-[#e02a78] transition-colors">
                Sign Up
              </button>
            </div>
            <p className="text-[#8A8FB9] text-sm mb-1">Contact Info</p>
            <p className="text-[#8A8FB9] text-sm leading-relaxed">
              17 Princess Road, London, Greater London NW1 8JR, UK
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-[18px] font-bold text-[#0D0E43] mb-6">
              Catagories
            </h3>
            <ul className="space-y-3">
              {[
                "Laptops & Computers",
                "Cameras & Photography",
                "Smart Phones & Tablets",
                "Video Games & Consoles",
                "Waterproof Headphones",
              ].map((item) => (
                <li key={item}>
                  <Link
                    to="#"
                    className="text-[#8A8FB9] text-sm hover:text-[#FB2E86] transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-[18px] font-bold text-[#0D0E43] mb-6">
              Customer Care
            </h3>
            <ul className="space-y-3">
              {[
                "My Account",
                "Discount",
                "Returns",
                "Orders History",
                "Order Tracking",
              ].map((item) => (
                <li key={item}>
                  <Link
                    to="#"
                    className="text-[#8A8FB9] text-sm hover:text-[#FB2E86] transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Pages */}
          <div>
            <h3 className="text-[18px] font-bold text-[#0D0E43] mb-6">
              Pages
            </h3>
            <ul className="space-y-3">
              {[
                { name: "Blog", link: "/blog" },
                { name: "Browse the Shop", link: "/products" },
                { name: "Category", link: "/products" },
                { name: "Pre-Built Pages", link: "/" },
                { name: "Visual Composer Elements", link: "/" },
                { name: "WooCommerce Pages", link: "/" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.link}
                    className="text-[#8A8FB9] text-sm hover:text-[#FB2E86] transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#E7E4F8] py-4">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
          <p className="text-[#9DA0AE] text-sm">
            ©Webecy - All Rights Reserved
          </p>
          <div className="flex items-center gap-3 mt-3 md:mt-0">
            <a
              href="#"
              className="w-8 h-8 bg-[#151875] text-white rounded-full flex items-center justify-center hover:bg-[#FB2E86] transition-colors"
            >
              <FaFacebookF size={14} />
            </a>
            <a
              href="#"
              className="w-8 h-8 bg-[#151875] text-white rounded-full flex items-center justify-center hover:bg-[#FB2E86] transition-colors"
            >
              <FaTwitter size={14} />
            </a>
            <a
              href="#"
              className="w-8 h-8 bg-[#151875] text-white rounded-full flex items-center justify-center hover:bg-[#FB2E86] transition-colors"
            >
              <FaInstagram size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;