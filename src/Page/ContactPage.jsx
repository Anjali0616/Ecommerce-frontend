import React, { useState } from "react";
import PageBanner from "../component/PageBanner";
import Footer from "./Footer";

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <PageBanner
        title="Contact Us"
        breadcrumbs={[
          { name: "Home", link: "/" },
          { name: "Pages", link: "/" },
          { name: "Contact us" },
        ]}
      />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Information About us */}
            <div>
              <h2 className="text-3xl font-bold text-[#151875] mb-6">
                Information About us
              </h2>
              <p className="text-[#8A8FB9] leading-relaxed mb-8">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mattis
                neque ultrices mattis aliquam, malesuada diam est. Malesuada sem
                tristique amet erat vitae eget dolor lobortis. Accumsan faucibus
                vitae lobortis quis bibendum quam.
              </p>
              {/* Color dots */}
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-[#5625DF]"></span>
                <span className="w-6 h-6 rounded-full bg-[#FF27B7]"></span>
                <span className="w-6 h-6 rounded-full bg-[#37DAF3]"></span>
              </div>
            </div>

            {/* Contact Way */}
            <div>
              <h2 className="text-3xl font-bold text-[#151875] mb-6">
                Contact Way
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Contact item 1 */}
                <div className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full bg-[#5726DF] shrink-0"></span>
                  <div>
                    <p className="text-[#8A8FB9] text-sm">
                      Tel: 877-67-88-99
                    </p>
                    <p className="text-[#8A8FB9] text-sm">
                      E-Mail: shop@store.com
                    </p>
                  </div>
                </div>
                {/* Contact item 2 */}
                <div className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full bg-[#FB2E86] shrink-0"></span>
                  <div>
                    <p className="text-[#8A8FB9] text-sm">Support Forum</p>
                    <p className="text-[#8A8FB9] text-sm">For over 24hr</p>
                  </div>
                </div>
                {/* Contact item 3 */}
                <div className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full bg-[#FFB265] shrink-0"></span>
                  <div>
                    <p className="text-[#8A8FB9] text-sm">
                      20 Margaret st, London
                    </p>
                    <p className="text-[#8A8FB9] text-sm">
                      Great britain, 3NM98-LK
                    </p>
                  </div>
                </div>
                {/* Contact item 4 */}
                <div className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full bg-[#1BE982] shrink-0"></span>
                  <div>
                    <p className="text-[#8A8FB9] text-sm">
                      Free standard shipping
                    </p>
                    <p className="text-[#8A8FB9] text-sm">on all orders.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Get In Touch + Illustration */}
      <section className="py-12 pb-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Form */}
            <div>
              <h2 className="text-3xl font-bold text-[#151875] mb-4">
                Get In Touch
              </h2>
              <p className="text-[#8A8FB9] leading-relaxed mb-8">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mattis
                neque ultrices tristique amet erat vitae eget dolor los vitae
                lobortis quis bibendum quam.
              </p>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name*"
                    required
                    className="w-full border border-gray-200 outline-none px-5 py-4 text-sm text-gray-600 rounded-sm focus:border-[#FB2E86] transition-colors"
                  />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your E-mail"
                    className="w-full border border-gray-200 outline-none px-5 py-4 text-sm text-gray-600 rounded-sm focus:border-[#FB2E86] transition-colors"
                  />
                </div>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject*"
                  required
                  className="w-full border border-gray-200 outline-none px-5 py-4 text-sm text-gray-600 rounded-sm focus:border-[#FB2E86] transition-colors"
                />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Type Your Message*"
                  required
                  rows={5}
                  className="w-full border border-gray-200 outline-none px-5 py-4 text-sm text-gray-600 rounded-sm resize-none focus:border-[#FB2E86] transition-colors"
                />
                <button
                  type="submit"
                  className="bg-[#FB2E86] text-white px-10 py-3 rounded-sm font-medium hover:bg-[#e02a78] transition-all duration-300 shadow-md hover:shadow-xl active:scale-95"
                >
                  Send Mail
                </button>
              </form>
            </div>

            {/* Illustration */}
            <div className="flex justify-center">
              <img
                src="https://illustrations.popsy.co/violet/customer-support.svg"
                alt="Contact Illustration"
                className="w-full max-w-lg object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default ContactPage;
