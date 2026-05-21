import React, { useState } from "react";
import { FiBell, FiSearch, FiUser, FiMail } from "react-icons/fi";

function AdminHeader() {
  const [searchTerm, setSearchTerm] = useState("");
  const email = localStorage.getItem("email") || "admin@hekto.com";

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-40">
      {/* Left - Page Title & Search */}
      <div className="flex items-center gap-6">
        <h1 className="text-lg font-bold text-[#151875] hidden lg:block">
          Admin Panel
        </h1>
        <div className="relative">
          <FiSearch
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search..."
            className="pl-9 pr-4 py-2 bg-[#F6F7FB] border border-transparent rounded-lg text-sm outline-none w-60 focus:border-[#FB2E86] focus:bg-white transition-all"
          />
        </div>
      </div>

      {/* Right - Notifications & User */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button className="relative w-10 h-10 rounded-lg bg-[#F6F7FB] flex items-center justify-center hover:bg-[#FB2E86]/10 hover:text-[#FB2E86] transition-all text-gray-500">
          <FiMail size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#FB2E86] rounded-full"></span>
        </button>
        <button className="relative w-10 h-10 rounded-lg bg-[#F6F7FB] flex items-center justify-center hover:bg-[#FB2E86]/10 hover:text-[#FB2E86] transition-all text-gray-500">
          <FiBell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#19D16F] rounded-full"></span>
        </button>

        {/* Divider */}
        <div className="w-px h-8 bg-gray-200"></div>

        {/* User Info */}
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-[#151875]">Admin</p>
            <p className="text-xs text-[#8A8FB9]">{email}</p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#7E33E0] to-[#FB2E86] flex items-center justify-center text-white font-bold text-sm shadow-lg">
            <FiUser size={18} />
          </div>
        </div>
      </div>
    </header>
  );
}

export default AdminHeader;
