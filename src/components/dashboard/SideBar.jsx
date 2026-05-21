import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FiHome,
  FiShoppingBag,
  FiUsers,
  FiShoppingCart,
  FiBarChart2,
  FiSettings,
  FiLogOut,
  FiChevronLeft,
  FiPackage,
  FiMessageSquare,
} from "react-icons/fi";

const menuItems = [
  { name: "Dashboard", icon: FiHome, link: "/dashboard" },
  { name: "Products", icon: FiShoppingBag, link: "/dashboard/products" },
  { name: "Orders", icon: FiShoppingCart, link: "/dashboard/orders" },
  { name: "Customers", icon: FiUsers, link: "/dashboard/customers" },
  { name: "Analytics", icon: FiBarChart2, link: "/dashboard/analytics" },
  { name: "Inventory", icon: FiPackage, link: "/dashboard/inventory" },
  { name: "Messages", icon: FiMessageSquare, link: "/dashboard/messages" },
  { name: "Settings", icon: FiSettings, link: "/dashboard/settings" },
];

function SideBar() {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`bg-[#1A1A2E] min-h-screen text-white flex flex-col transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-5 border-b border-white/10">
        {!collapsed && (
          <Link to="/dashboard" className="text-2xl font-bold text-white">
            Hekto
          </Link>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`text-white/60 hover:text-white transition-all duration-300 ${
            collapsed ? "mx-auto rotate-180" : ""
          }`}
        >
          <FiChevronLeft size={20} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 px-3 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.link;
          return (
            <Link
              key={item.name}
              to={item.link}
              className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all duration-300 group ${
                isActive
                  ? "bg-[#FB2E86] text-white shadow-lg shadow-[#FB2E86]/30"
                  : "text-white/60 hover:text-white hover:bg-white/10"
              }`}
              title={collapsed ? item.name : ""}
            >
              <Icon
                size={20}
                className={`shrink-0 ${
                  isActive
                    ? "text-white"
                    : "text-white/50 group-hover:text-white"
                }`}
              />
              {!collapsed && <span>{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-white/10">
        <Link
          to="/login"
          className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium text-white/60 hover:text-red-400 hover:bg-red-400/10 transition-all duration-300"
        >
          <FiLogOut size={20} className="shrink-0" />
          {!collapsed && <span>Logout</span>}
        </Link>
      </div>
    </aside>
  );
}

export default SideBar;
