import React, { useState } from "react";
import PageBanner from "../components/layout/PageBanner";
import BrandLogos from "../components/layout/BrandLogos";
import Footer from "../components/layout/Footer";

function FaqPage() {
  const faqs = [
    {
      question: "Eu dictumst cum at sed euismood condimentum?",
      answer:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tincidunt sed tristique mollis vitae, consequat gravida sagittis.",
    },
    {
      question: "Magna bibendum est fermentum eros.",
      answer:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tincidunt sed tristique mollis vitae, consequat gravida sagittis.",
    },
    {
      question: "Odio muskana hak eris conseekin sceleton?",
      answer:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tincidunt sed tristique mollis vitae, consequat gravida sagittis.",
    },
    {
      question: "Elit id blandit sabara boi velit guo mara?",
      answer:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tincidunt sed tristique mollis vitae, consequat gravida sagittis.",
    },
  ];

  const [formData, setFormData] = useState({
    name: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your question has been submitted.");
    setFormData({ name: "", subject: "", message: "" });
  };

  return (
    <div>
      <PageBanner
        title="FAQ"
        breadcrumbs={[
          { name: "Home", link: "/" },
          { name: "Pages", link: "/" },
          { name: "Faq" },
        ]}
      />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* General Information */}
            <div>
              <h2 className="text-3xl font-bold text-[#151875] mb-10">
                Generel Information
              </h2>

              <div className="space-y-8">
                {faqs.map((faq, index) => (
                  <div key={index}>
                    <h3 className="text-base font-bold text-[#151875] mb-3">
                      {faq.question}
                    </h3>
                    <p className="text-[#8A8FB9] text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Ask a Question */}
            <div>
              <h2 className="text-3xl font-bold text-[#151875] mb-10">
                Ask a Question
              </h2>

              <form onSubmit={handleSubmit} className="space-y-5">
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
                  rows={6}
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
          </div>
        </div>
      </section>

      <BrandLogos />
      <Footer />
    </div>
  );
}

export default FaqPage;
