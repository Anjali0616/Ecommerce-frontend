import React, { useState } from "react";
import PageBanner from "../components/layout/PageBanner";
import Footer from "../components/layout/Footer";

function CartPage() {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Ut diam consequat", color: "Brown", size: "XL", price: 32.0, quantity: 1, total: 219.0, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=100&h=100&fit=crop" },
    { id: 2, name: "Vel faucibus posuere", color: "Brown", size: "XL", price: 32.0, quantity: 1, total: 219.0, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=100&h=100&fit=crop" },
    { id: 3, name: "Ac vitae vestibulum", color: "Brown", size: "XL", price: 32.0, quantity: 1, total: 219.0, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=100&h=100&fit=crop" },
    { id: 4, name: "Elit massa diam", color: "Brown", size: "XL", price: 32.0, quantity: 1, total: 219.0, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=100&h=100&fit=crop" },
    { id: 5, name: "Proin pharetra elementum", color: "Brown", size: "XL", price: 39.0, quantity: 1, total: 219.0, image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=100&h=100&fit=crop" },
  ]);

  const [shipping, setShipping] = useState({
    country: "Bangladesh",
    city: "Mirpur Dhaka - 1200",
    postal: "",
  });

  const updateQuantity = (id, delta) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div>
      <PageBanner
        title="Shopping Curt"
        breadcrumbs={[
          { name: "Home", link: "/" },
          { name: "Pages", link: "/" },
          { name: "Shopping Curt" },
        ]}
      />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Cart Table */}
            <div className="lg:col-span-2">
              {/* Table Header */}
              <div className="grid grid-cols-4 gap-4 pb-4 border-b border-gray-200 mb-4">
                <h3 className="text-lg font-bold text-[#151875]">Product</h3>
                <h3 className="text-lg font-bold text-[#151875] text-center">Price</h3>
                <h3 className="text-lg font-bold text-[#151875] text-center">Quantity</h3>
                <h3 className="text-lg font-bold text-[#151875] text-center">Total</h3>
              </div>

              {/* Cart Items */}
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-4 gap-4 items-center py-4 border-b border-gray-100"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-sm"
                      />
                      <button
                        onClick={() => removeItem(item.id)}
                        className="absolute -top-1 -right-1 w-4 h-4 bg-[#151875] text-white rounded-full text-[8px] flex items-center justify-center hover:bg-[#FB2E86] transition-colors"
                      >
                        ×
                      </button>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#151875]">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#8A8FB9]">
                        Color: {item.color}
                      </p>
                      <p className="text-xs text-[#8A8FB9]">
                        Size: {item.size}
                      </p>
                    </div>
                  </div>

                  <p className="text-center text-[#151875] font-medium">
                    ${item.price.toFixed(2)}
                  </p>

                  <div className="flex justify-center items-center">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-7 h-7 bg-gray-100 text-[#151875] rounded-sm text-sm hover:bg-[#FB2E86] hover:text-white transition-colors"
                    >
                      -
                    </button>
                    <span className="w-8 text-center text-sm text-[#151875] font-medium">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-7 h-7 bg-gray-100 text-[#151875] rounded-sm text-sm hover:bg-[#FB2E86] hover:text-white transition-colors"
                    >
                      +
                    </button>
                  </div>

                  <p className="text-center text-[#151875] font-medium">
                    £{(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}

              {/* Action Buttons */}
              <div className="flex justify-between mt-8">
                <button className="bg-[#FB2E86] text-white px-6 py-2.5 rounded-sm text-sm font-medium hover:bg-[#e02a78] transition-colors">
                  Update Cart
                </button>
                <button
                  onClick={() => setCartItems([])}
                  className="bg-[#FB2E86] text-white px-6 py-2.5 rounded-sm text-sm font-medium hover:bg-[#e02a78] transition-colors"
                >
                  Clear Cart
                </button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Cart Totals */}
              <div>
                <h3 className="text-xl font-bold text-[#151875] text-center mb-6">
                  Cart Totals
                </h3>
                <div className="bg-[#F4F4FC] rounded-sm p-6 space-y-5">
                  <div className="flex justify-between border-b border-gray-200 pb-4">
                    <span className="text-[#151875] font-medium">Subtotals:</span>
                    <span className="text-[#151875] font-medium">
                      £{subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 pb-4">
                    <span className="text-[#151875] font-medium">Totals:</span>
                    <span className="text-[#151875] font-medium">
                      £{(subtotal + 106).toFixed(2)}
                    </span>
                  </div>
                  <p className="text-xs text-[#8A8FB9] flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#19D16F] inline-block"></span>
                    Shipping & taxes calculated at checkout
                  </p>
                  <button className="w-full bg-[#19D16F] text-white py-3 rounded-sm font-medium hover:bg-[#15b85e] transition-colors">
                    Proceed To Checkout
                  </button>
                </div>
              </div>

              {/* Calculate Shipping */}
              <div>
                <h3 className="text-xl font-bold text-[#151875] text-center mb-6">
                  Calculate Shopping
                </h3>
                <div className="bg-[#F4F4FC] rounded-sm p-6 space-y-4">
                  <input
                    type="text"
                    value={shipping.country}
                    onChange={(e) =>
                      setShipping({ ...shipping, country: e.target.value })
                    }
                    placeholder="Bangladesh"
                    className="w-full border-b border-gray-200 bg-transparent py-3 text-sm text-[#8A8FB9] outline-none focus:border-[#FB2E86] transition-colors"
                  />
                  <input
                    type="text"
                    value={shipping.city}
                    onChange={(e) =>
                      setShipping({ ...shipping, city: e.target.value })
                    }
                    placeholder="Mirpur Dhaka - 1200"
                    className="w-full border-b border-gray-200 bg-transparent py-3 text-sm text-[#8A8FB9] outline-none focus:border-[#FB2E86] transition-colors"
                  />
                  <input
                    type="text"
                    value={shipping.postal}
                    onChange={(e) =>
                      setShipping({ ...shipping, postal: e.target.value })
                    }
                    placeholder="Postal Code"
                    className="w-full border-b border-gray-200 bg-transparent py-3 text-sm text-[#8A8FB9] outline-none focus:border-[#FB2E86] transition-colors"
                  />
                  <button className="bg-[#FB2E86] text-white px-8 py-2.5 rounded-sm text-sm font-medium hover:bg-[#e02a78] transition-colors mt-2">
                    Calculate Shiping
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default CartPage;
