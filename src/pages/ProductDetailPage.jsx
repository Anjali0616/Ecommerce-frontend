import React, { useState } from "react";
import { useParams } from "react-router-dom";
import PageBanner from "../components/layout/PageBanner";
import BrandLogos from "../components/layout/BrandLogos";
import Footer from "../components/layout/Footer";
import { Heart, ShoppingCart } from "lucide-react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

function ProductDetailPage() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("Description");
  const [activeImage, setActiveImage] = useState(0);

  const product = {
    name: "Playwood arm chair",
    rating: 5,
    price: "$32.00",
    oldPrice: "$39.00",
    color: "Varies",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris tellus porttitor purus, et volutpat sit.",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=400&fit=crop",
    ],
  };

  const tabs = ["Description", "Additional Info", "Reviews", "Video"];

  const relatedProducts = [
    { id: 1, name: "Mens Fashion", rating: 5, price: "$43.00", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=280&fit=crop" },
    { id: 2, name: "Women's Fashion", rating: 5, price: "$67.00", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=280&fit=crop" },
    { id: 3, name: "Wolx Dummy Fashion", rating: 5, price: "$67.00", image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&h=280&fit=crop" },
    { id: 4, name: "Top Wall Digital Clock", rating: 5, price: "$51.00", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=280&fit=crop" },
  ];

  return (
    <div>
      <PageBanner
        title="Product Details"
        breadcrumbs={[
          { name: "Home", link: "/" },
          { name: "Pages", link: "/" },
          { name: "Product Details" },
        ]}
      />

      {/* Product Detail Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-white shadow-lg rounded-sm overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Left - Images */}
              <div className="p-8 flex gap-4">
                {/* Thumbnail column */}
                <div className="flex flex-col gap-3">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`w-20 h-20 rounded-sm overflow-hidden border-2 transition-all ${
                        activeImage === i
                          ? "border-[#FB2E86] shadow-md"
                          : "border-gray-200 hover:border-[#7E33E0]"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`thumb ${i}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>

                {/* Main image */}
                <div className="flex-1 bg-[#F6F7FB] rounded-sm overflow-hidden flex items-center justify-center">
                  <img
                    src={product.images[activeImage]}
                    alt={product.name}
                    className="w-full h-[400px] object-cover transition-all duration-500"
                  />
                </div>
              </div>

              {/* Right - Info */}
              <div className="p-8 flex flex-col justify-center">
                <h1 className="text-3xl font-bold text-[#0D134E] mb-3">
                  {product.name}
                </h1>

                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[#FFC107]">
                    {"★".repeat(product.rating)}
                  </span>
                  <span className="text-[#8A8FB9] text-sm">
                    ({product.rating}.0)
                  </span>
                </div>

                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[#151875] font-bold text-lg">
                    {product.price}
                  </span>
                  <span className="text-[#FB2E86] line-through text-sm">
                    {product.oldPrice}
                  </span>
                </div>

                <p className="text-sm text-[#0D134E] font-medium mb-2">
                  Color:
                </p>

                <p className="text-[#8A8FB9] text-sm leading-relaxed mb-6">
                  {product.description}
                </p>

                <div className="flex items-center gap-4 mb-6">
                  <button className="text-[#151875] font-medium text-sm flex items-center gap-2 hover:text-[#FB2E86] transition-colors">
                    Add To Cart <ShoppingCart size={16} />
                  </button>
                  <button className="text-[#151875] hover:text-[#FB2E86] transition-colors">
                    <Heart size={18} />
                  </button>
                </div>

                <p className="text-sm text-[#151875] mb-2">
                  <span className="font-medium">Categories:</span>
                </p>
                <p className="text-sm text-[#151875] mb-3">
                  <span className="font-medium">Tags:</span>
                </p>

                <div className="flex items-center gap-3">
                  <span className="text-sm text-[#151875] font-medium">
                    Share:
                  </span>
                  <a href="#" className="w-7 h-7 rounded-full bg-[#5625DF] text-white flex items-center justify-center text-xs hover:bg-[#FB2E86] transition-colors"><FaFacebookF size={11} /></a>
                  <a href="#" className="w-7 h-7 rounded-full bg-[#FF27B7] text-white flex items-center justify-center text-xs hover:bg-[#FB2E86] transition-colors"><FaInstagram size={11} /></a>
                  <a href="#" className="w-7 h-7 rounded-full bg-[#37DAF3] text-white flex items-center justify-center text-xs hover:bg-[#FB2E86] transition-colors"><FaTwitter size={11} /></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="py-12 bg-[#F9F8FE]">
        <div className="container mx-auto px-4">
          {/* Tab Navigation */}
          <div className="flex gap-8 mb-8 border-b border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-lg font-medium transition-all ${
                  activeTab === tab
                    ? "text-[#151875] border-b-2 border-[#151875]"
                    : "text-[#8A8FB9] hover:text-[#151875]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === "Description" && (
            <div>
              <h3 className="text-lg font-bold text-[#151875] mb-4">
                Varius tempor.
              </h3>
              <p className="text-[#8A8FB9] leading-relaxed mb-6">
                Aliquam dis vulputate vulputate integer sagittis. Faucibus dolor
                ornare faucibus vel sed et eleifend. At quis quis nullam lacus
                porttitor vitae nibh. Morbi iaculis vitae est nibh. Sit
                blandit et, ut aliquam. Eget in et magna convallis urna.
              </p>
              <h3 className="text-lg font-bold text-[#151875] mb-4">
                More details
              </h3>
              <ul className="space-y-3 text-[#8A8FB9] text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-[#151875] mt-0.5">→</span>
                  Aliquam dis vulputate integer sagittis. Faucibus dolor ornare faucibus vel sed et eleifend. Eu laoreet eu eros nec. Dui, morbi
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#FB2E86] mt-0.5">→</span>
                  Viverra sit vulputate eu posuere integer congue. Elementum nulla sit viverra purus convallis
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#151875] mt-0.5">→</span>
                  Viverra sit vulputate eu posuere integer congue. Elementum nulla sit viverra purus convallis
                </li>
              </ul>
            </div>
          )}

          {activeTab === "Additional Info" && (
            <div>
              <p className="text-[#8A8FB9] leading-relaxed">Weight: 1.5 kg | Dimensions: 45 x 20 x 30 cm | Material: Premium Wood & Leather</p>
            </div>
          )}

          {activeTab === "Reviews" && (
            <div>
              <p className="text-[#8A8FB9]">No reviews yet. Be the first to write a review!</p>
            </div>
          )}

          {activeTab === "Video" && (
            <div>
              <p className="text-[#8A8FB9]">Product video coming soon.</p>
            </div>
          )}
        </div>
      </section>

      {/* Related Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-[#151875] mb-10">
            Related Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((item) => (
              <div key={item.id} className="group cursor-pointer">
                <div className="overflow-hidden rounded-sm bg-[#F6F7FB]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-60 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="mt-4">
                  <h3 className="text-[#151875] font-bold group-hover:text-[#FB2E86] transition-colors">
                    {item.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[#FFC107] text-xs">
                      {"★".repeat(item.rating)}
                    </span>
                  </div>
                  <p className="text-[#151875] font-semibold mt-1">
                    {item.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BrandLogos />
      <Footer />
    </div>
  );
}

export default ProductDetailPage;
