import React, { useState } from "react";
import { RxCross1 } from "react-icons/rx";
import { CiMenuBurger } from "react-icons/ci";
import { Link, useLocation } from "react-router-dom";

const navilinks = [
  { name: "Home", link: "/" },
  { name: "Pages", link: "/about" },
  { name: "Products", link: "/products" },
  { name: "Blog", link: "/blog" },
  { name: "Shop", link: "/products" },
  { name: "Contact", link: "/contact" },
];

function Header() {
  const [isToggled, setIsToggled] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* Top Bar */}
      <div className="bg-[#7E33E0] text-white text-sm">
        <div className="container mx-auto px-4 flex justify-between h-11 items-center">
          <div className="flex gap-6 items-center">
            <span className="flex items-center gap-1">
              <span className="text-xs">📧</span> mhhasanul@gmail.com
            </span>
            <span className="flex items-center gap-1">
              <span className="text-xs">📞</span> (12345)67890
            </span>
          </div>
          <div className="hidden md:flex gap-4 items-center text-sm">
            <span className="cursor-pointer hover:text-pink-200 transition-colors">
              English ▾
            </span>
            <span className="cursor-pointer hover:text-pink-200 transition-colors">
              USD ▾
            </span>
            <Link
              to="/login"
              className="hover:text-pink-200 transition-colors flex items-center gap-1"
            >
              Login 👤
            </Link>
            <Link
              to="/wishlist"
              className="hover:text-pink-200 transition-colors flex items-center gap-1"
            >
              Wishlist ♡
            </Link>
            <Link
              to="/products"
              className="hover:text-pink-200 transition-colors"
            >
              🛒
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="text-[28px] font-bold text-[#0D0E43]">
            Hekto
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:block">
            <ul className="flex gap-8">
              {navilinks.map((el, index) => (
                <li key={index}>
                  <Link
                    to={el.link}
                    className={`text-sm font-medium transition-colors duration-300 ${
                      location.pathname === el.link
                        ? "text-[#FB2E86]"
                        : "text-[#0D0E43] hover:text-[#FB2E86]"
                    }`}
                  >
                    {el.name}
                    {el.name === "Home" && (
                      <span className="ml-0.5 text-xs">▾</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Search bar */}
          <div className="hidden md:flex">
            <input
              type="text"
              placeholder="Search"
              className="border border-gray-200 px-4 py-2 outline-none text-sm w-[200px] focus:border-[#FB2E86] transition-colors"
            />
            <button className="bg-[#FB2E86] px-4 text-white hover:bg-[#e02a78] transition-colors">
              🔍
            </button>
          </div>

          {/* Mobile toggle */}
          <div className="md:hidden text-[#7E33E0]">
            <div className="relative w-6 h-6">
              <RxCross1
                className={`absolute text-xl transition-all duration-300
                ${
                  isToggled
                    ? "opacity-100 scale-100 rotate-0"
                    : "opacity-0 scale-0 rotate-90"
                }`}
                onClick={() => setIsToggled(false)}
              />
              <CiMenuBurger
                className={`absolute text-xl transition-all duration-300
                ${
                  isToggled
                    ? "opacity-0 scale-0 -rotate-90"
                    : "opacity-100 scale-100 rotate-0"
                }`}
                onClick={() => setIsToggled(true)}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isToggled && (
        <div
          className="fixed inset-0 bg-black/60 z-40"
          onClick={() => setIsToggled(false)}
        >
          <div
            className="fixed right-0 top-0 h-full w-2/3 max-w-xs bg-white z-50 p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-8">
              <span className="text-xl font-bold text-[#0D0E43]">Menu</span>
              <RxCross1
                className="text-xl text-gray-600 cursor-pointer hover:text-[#FB2E86]"
                onClick={() => setIsToggled(false)}
              />
            </div>
            <ul className="flex flex-col gap-5 text-lg">
              {navilinks.map((el, index) => (
                <li key={index}>
                  <Link
                    to={el.link}
                    onClick={() => setIsToggled(false)}
                    className={`block transition-colors duration-300 ${
                      location.pathname === el.link
                        ? "text-[#FB2E86] font-medium"
                        : "text-gray-700 hover:text-[#FB2E86]"
                    }`}
                  >
                    {el.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Mobile Search */}
            <div className="mt-8 flex">
              <input
                type="text"
                placeholder="Search"
                className="border border-gray-200 px-3 py-2 outline-none text-sm flex-1 focus:border-[#FB2E86]"
              />
              <button className="bg-[#FB2E86] px-3 text-white text-sm">
                🔍
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Header;