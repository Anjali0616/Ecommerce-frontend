import React, { useState } from "react";
import { RxCross1 } from "react-icons/rx";
import { CiMenuBurger } from "react-icons/ci";
import { Link, useLocation } from "react-router-dom";

const pagesDropdown = [
  { name: "About Us", link: "/about" },
  { name: "Contact Us", link: "/contact" },
  { name: "FAQ", link: "/faq" },
  { name: "My Account", link: "/login" },
  { name: "Shopping Cart", link: "/cart" },
];

const navilinks = [
  { name: "Home", link: "/" },
  { name: "Pages", link: "/about", hasDropdown: true },
  { name: "Products", link: "/shop" },
  { name: "Blog", link: "/blog" },
  { name: "Shop", link: "/shop" },
  { name: "Contact", link: "/contact" },
];

function Header() {
  const [isToggled, setIsToggled] = useState(false);
  const [pagesOpen, setPagesOpen] = useState(false);
  const [mobilePagesOpen, setMobilePagesOpen] = useState(false);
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
              to="/cart"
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
                <li
                  key={index}
                  className="relative"
                  onMouseEnter={() =>
                    el.hasDropdown && setPagesOpen(true)
                  }
                  onMouseLeave={() =>
                    el.hasDropdown && setPagesOpen(false)
                  }
                >
                  <Link
                    to={el.link}
                    className={`text-sm font-medium transition-colors duration-300 flex items-center gap-0.5 ${
                      location.pathname === el.link ||
                      (el.hasDropdown &&
                        pagesDropdown.some(
                          (p) => p.link === location.pathname
                        ))
                        ? "text-[#FB2E86]"
                        : "text-[#0D0E43] hover:text-[#FB2E86]"
                    }`}
                  >
                    {el.name}
                    {(el.name === "Home" || el.hasDropdown) && (
                      <span className="text-xs ml-0.5">▾</span>
                    )}
                  </Link>

                  {/* Pages Dropdown */}
                  {el.hasDropdown && pagesOpen && (
                    <div className="absolute top-full left-0 mt-0 w-48 bg-white shadow-xl rounded-sm border border-gray-100 py-2 z-50 animate-fadeIn">
                      {/* Invisible bridge so mouse doesn't lose hover */}
                      <div className="absolute -top-2 left-0 w-full h-2"></div>
                      {pagesDropdown.map((page, i) => (
                        <Link
                          key={i}
                          to={page.link}
                          className={`block px-5 py-2.5 text-sm transition-all duration-200 ${
                            location.pathname === page.link
                              ? "text-[#FB2E86] bg-[#F6F5FF] font-medium"
                              : "text-[#0D0E43] hover:text-[#FB2E86] hover:bg-[#F6F5FF] hover:pl-7"
                          }`}
                        >
                          {page.name}
                        </Link>
                      ))}
                    </div>
                  )}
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
            className="fixed right-0 top-0 h-full w-2/3 max-w-xs bg-white z-50 p-8 shadow-2xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-8">
              <span className="text-xl font-bold text-[#0D0E43]">Menu</span>
              <RxCross1
                className="text-xl text-gray-600 cursor-pointer hover:text-[#FB2E86]"
                onClick={() => setIsToggled(false)}
              />
            </div>
            <ul className="flex flex-col gap-3 text-lg">
              {navilinks.map((el, index) => (
                <li key={index}>
                  {el.hasDropdown ? (
                    <>
                      {/* Pages with expandable sub-links */}
                      <button
                        onClick={() =>
                          setMobilePagesOpen(!mobilePagesOpen)
                        }
                        className={`w-full text-left flex items-center justify-between transition-colors duration-300 py-1 ${
                          mobilePagesOpen
                            ? "text-[#FB2E86] font-medium"
                            : "text-gray-700"
                        }`}
                      >
                        {el.name}
                        <span
                          className={`text-xs transition-transform duration-300 ${
                            mobilePagesOpen ? "rotate-180" : ""
                          }`}
                        >
                          ▾
                        </span>
                      </button>
                      {mobilePagesOpen && (
                        <ul className="ml-4 mt-2 space-y-2 border-l-2 border-[#F6F5FF] pl-4">
                          {pagesDropdown.map((page, i) => (
                            <li key={i}>
                              <Link
                                to={page.link}
                                onClick={() => setIsToggled(false)}
                                className={`block text-base transition-colors duration-300 ${
                                  location.pathname === page.link
                                    ? "text-[#FB2E86] font-medium"
                                    : "text-gray-500 hover:text-[#FB2E86]"
                                }`}
                              >
                                {page.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link
                      to={el.link}
                      onClick={() => setIsToggled(false)}
                      className={`block transition-colors duration-300 py-1 ${
                        location.pathname === el.link
                          ? "text-[#FB2E86] font-medium"
                          : "text-gray-700 hover:text-[#FB2E86]"
                      }`}
                    >
                      {el.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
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
