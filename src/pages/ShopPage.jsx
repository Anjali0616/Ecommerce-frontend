import React, { useState } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/layout/PageBanner";
import BrandLogos from "../components/layout/BrandLogos";
import Footer from "../components/layout/Footer";
import { Heart, ShoppingCart, Search } from "lucide-react";

function ShopPage() {
  const [viewType, setViewType] = useState("list");

  const brands = [
    { name: "Coaster Furniture", checked: false },
    { name: "Fusion Dot High Fashion", checked: false },
    { name: "Unique Furniture Restore", checked: true },
    { name: "Dream Furniture Flipping", checked: false },
    { name: "Young Repurposed", checked: false },
    { name: "Green DIY furniture", checked: false },
  ];

  const discountOffers = [
    { name: "20% Cashback", checked: false },
    { name: "5% Cashback Offer", checked: false },
    { name: "25% Discount Offer", checked: false },
  ];

  const ratingItems = [
    { stars: 5, count: 2341 },
    { stars: 4, count: 1726 },
    { stars: 3, count: 258 },
    { stars: 2, count: 25 },
    { stars: 1, count: 3 },
  ];

  const categories = [
    "Prestashop", "Magento", "Bigcommerce", "osCommerce",
    "3dcart", "Bags", "Accessories", "Jewellery", "Watches",
  ];

  const priceRanges = [
    "$0.00 - $150.00", "$150.00 - $350.00",
    "$150.00 - $504.00", "$450.00 +",
  ];

  const colors = [
    { name: "Blue", color: "#5625DF" },
    { name: "Orange", color: "#FF9100" },
    { name: "Brown", color: "#A0522D" },
    { name: "Green", color: "#1BE982" },
    { name: "Purple", color: "#7E33E0" },
    { name: "Sky", color: "#37DAF3" },
  ];

  const products = [
    { id: 1, name: "Dictum morbi", oldPrice: "$52.00", price: "$26.00", rating: 4, desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Magna in est adipiscing in phasellus non in justo.", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=200&fit=crop" },
    { id: 2, name: "Sodales sit", oldPrice: "$52.00", price: "$26.00", rating: 5, desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Magna in est adipiscing in phasellus non in justo.", image: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=300&h=200&fit=crop" },
    { id: 3, name: "Nibh varius", oldPrice: "$52.00", price: "$26.00", rating: 3, desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Magna in est.", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop" },
    { id: 4, name: "Mauris quis", oldPrice: "$52.00", price: "$26.00", rating: 5, desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Magna in est adipiscing in phasellus non in justo.", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300&h=200&fit=crop" },
    { id: 5, name: "Morbi sagittis", oldPrice: "$52.00", price: "$26.00", rating: 3, desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Magna in est adipiscing.", image: "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=300&h=200&fit=crop" },
    { id: 6, name: "Ultrices venenatis", oldPrice: "$52.00", price: "$26.00", rating: 3, desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vitae eu ut.", image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=300&h=200&fit=crop" },
    { id: 7, name: "Scelerisque dignissim", oldPrice: "$52.00", price: "$26.00", rating: 4, desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Magna in est.", image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=300&h=200&fit=crop" },
  ];

  return (
    <div>
      <PageBanner
        title="Shop Left Sidebar"
        breadcrumbs={[
          { name: "Home", link: "/" },
          { name: "Pages", link: "/" },
          { name: "Shop Left Sidebar" },
        ]}
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Top bar */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
            <div>
              <h2 className="text-xl font-bold text-[#151875]">
                Ecommerce Accesories & Fashion Item
              </h2>
              <p className="text-[#8A8FB9] text-sm">
                About {products.length * 100} results (0.62 seconds)
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-[#3F509E] text-sm">Per Page:</span>
                <input type="text" className="border border-gray-200 w-14 px-2 py-1 text-sm outline-none focus:border-[#FB2E86]" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#3F509E] text-sm">Sort By:</span>
                <select className="border border-gray-200 px-2 py-1 text-sm outline-none text-[#8A8FB9] focus:border-[#FB2E86]">
                  <option>Best Match</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#3F509E] text-sm">View:</span>
                <button onClick={() => setViewType("grid")} className={`text-lg ${viewType === "grid" ? "text-[#FB2E86]" : "text-[#8A8FB9]"}`}>⊞</button>
                <button onClick={() => setViewType("list")} className={`text-lg ${viewType === "list" ? "text-[#FB2E86]" : "text-[#8A8FB9]"}`}>☰</button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Left Sidebar */}
            <aside className="space-y-8">
              {/* Product Brand */}
              <div>
                <h3 className="text-lg font-bold text-[#151875] mb-4 underline underline-offset-4">Product Brand</h3>
                <div className="space-y-2">
                  {brands.map((brand, i) => (
                    <label key={i} className="flex items-center gap-2 text-[#7E81A2] text-sm cursor-pointer hover:text-[#FB2E86] transition-colors">
                      <input type="checkbox" defaultChecked={brand.checked} className="accent-[#7E33E0] w-3.5 h-3.5" />
                      {brand.name}
                    </label>
                  ))}
                </div>
              </div>

              {/* Discount Offer */}
              <div>
                <h3 className="text-lg font-bold text-[#151875] mb-4 underline underline-offset-4">Discount Offer</h3>
                <div className="space-y-2">
                  {discountOffers.map((offer, i) => (
                    <label key={i} className="flex items-center gap-2 text-[#7E81A2] text-sm cursor-pointer hover:text-[#FB2E86] transition-colors">
                      <input type="checkbox" className="accent-[#FB2E86] w-3.5 h-3.5" />
                      {offer.name}
                    </label>
                  ))}
                </div>
              </div>

              {/* Rating Item */}
              <div>
                <h3 className="text-lg font-bold text-[#151875] mb-4 underline underline-offset-4">Rating Item</h3>
                <div className="space-y-2">
                  {ratingItems.map((item, i) => (
                    <label key={i} className="flex items-center gap-2 text-sm cursor-pointer">
                      <input type="checkbox" className="accent-[#FFC107] w-3.5 h-3.5" />
                      <span className="text-[#FFC107]">{"★".repeat(item.stars)}{"☆".repeat(5 - item.stars)}</span>
                      <span className="text-[#8A8FB9]">({item.count})</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Categories */}
              <div>
                <h3 className="text-lg font-bold text-[#151875] mb-4 underline underline-offset-4">Categories</h3>
                <div className="space-y-2">
                  {categories.map((cat, i) => (
                    <label key={i} className="flex items-center gap-2 text-[#7E81A2] text-sm cursor-pointer hover:text-[#FB2E86] transition-colors">
                      <input type="checkbox" className="accent-[#FB2E86] w-3.5 h-3.5" />
                      {cat}
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div>
                <h3 className="text-lg font-bold text-[#151875] mb-4 underline underline-offset-4">Price Filter</h3>
                <div className="space-y-2">
                  {priceRanges.map((range, i) => (
                    <label key={i} className="flex items-center gap-2 text-[#7E81A2] text-sm cursor-pointer hover:text-[#FB2E86] transition-colors">
                      <input type="checkbox" className="accent-[#FB2E86] w-3.5 h-3.5" />
                      {range}
                    </label>
                  ))}
                </div>
              </div>

              {/* Filter By Color */}
              <div>
                <h3 className="text-lg font-bold text-[#151875] mb-4 underline underline-offset-4">Filter By Color</h3>
                <div className="grid grid-cols-3 gap-2">
                  {colors.map((c, i) => (
                    <label key={i} className="flex items-center gap-1.5 text-[#7E81A2] text-xs cursor-pointer">
                      <span className="w-3 h-3 rounded-full inline-block" style={{ backgroundColor: c.color }}></span>
                      {c.name}
                    </label>
                  ))}
                </div>
              </div>
            </aside>

            {/* Product List */}
            <div className="lg:col-span-3 space-y-6">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="group flex flex-col md:flex-row gap-6 bg-white shadow-sm hover:shadow-lg rounded-sm overflow-hidden transition-all duration-300"
                >
                  <div className="w-full md:w-72 h-52 bg-[#F6F7FB] flex items-center justify-center shrink-0 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex-1 p-4 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-bold text-[#151875] group-hover:text-[#FB2E86] transition-colors">
                        {product.name}
                      </h3>
                      <span className="text-[#FFC107] text-sm">
                        {"★".repeat(product.rating)}{"☆".repeat(5 - product.rating)}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-[#151875] font-bold">{product.price}</span>
                      <span className="text-[#FB2E86] line-through text-sm">{product.oldPrice}</span>
                    </div>
                    <p className="text-[#8A8FB9] text-sm leading-relaxed mb-4">
                      {product.desc}
                    </p>
                    <div className="flex items-center gap-3">
                      <button className="p-2 text-[#151875] hover:text-[#FB2E86] transition-colors"><ShoppingCart size={18} /></button>
                      <button className="p-2 text-[#151875] hover:text-[#FB2E86] transition-colors"><Heart size={18} /></button>
                      <button className="p-2 text-[#151875] hover:text-[#FB2E86] transition-colors"><Search size={18} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <BrandLogos />
      <Footer />
    </div>
  );
}

export default ShopPage;
