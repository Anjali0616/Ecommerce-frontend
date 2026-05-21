import React from "react";
import { Link } from "react-router-dom";
import {
  FiShoppingBag,
  FiDollarSign,
  FiUsers,
  FiTrendingUp,
  FiArrowUpRight,
  FiArrowDownRight,
  FiPackage,
  FiEye,
} from "react-icons/fi";

function DashboardPage() {
  const stats = [
    {
      title: "Total Revenue",
      value: "$45,231",
      change: "+20.1%",
      isUp: true,
      icon: FiDollarSign,
      color: "from-[#7E33E0] to-[#5A1DB5]",
      shadowColor: "shadow-[#7E33E0]/20",
    },
    {
      title: "Total Orders",
      value: "1,234",
      change: "+15.3%",
      isUp: true,
      icon: FiShoppingBag,
      color: "from-[#FB2E86] to-[#D91A6E]",
      shadowColor: "shadow-[#FB2E86]/20",
    },
    {
      title: "Active Customers",
      value: "573",
      change: "+8.2%",
      isUp: true,
      icon: FiUsers,
      color: "from-[#19D16F] to-[#13A85A]",
      shadowColor: "shadow-[#19D16F]/20",
    },
    {
      title: "Conversion Rate",
      value: "3.24%",
      change: "-2.1%",
      isUp: false,
      icon: FiTrendingUp,
      color: "from-[#FF9100] to-[#E07D00]",
      shadowColor: "shadow-[#FF9100]/20",
    },
  ];

  const recentOrders = [
    {
      id: "#ORD-7891",
      customer: "John Smith",
      product: "Cantilever Chair",
      amount: "$120.00",
      status: "Delivered",
      statusColor: "bg-[#19D16F]/10 text-[#19D16F]",
      date: "Mar 07, 2026",
    },
    {
      id: "#ORD-7890",
      customer: "Sarah Johnson",
      product: "Modern Sofa Set",
      amount: "$450.00",
      status: "Processing",
      statusColor: "bg-[#FF9100]/10 text-[#FF9100]",
      date: "Mar 06, 2026",
    },
    {
      id: "#ORD-7889",
      customer: "Mike Wilson",
      product: "Wooden Table",
      amount: "$85.00",
      status: "Shipped",
      statusColor: "bg-[#7E33E0]/10 text-[#7E33E0]",
      date: "Mar 06, 2026",
    },
    {
      id: "#ORD-7888",
      customer: "Emily Davis",
      product: "Office Chair Pro",
      amount: "$230.00",
      status: "Delivered",
      statusColor: "bg-[#19D16F]/10 text-[#19D16F]",
      date: "Mar 05, 2026",
    },
    {
      id: "#ORD-7887",
      customer: "Alex Brown",
      product: "Desk Lamp",
      amount: "$45.00",
      status: "Cancelled",
      statusColor: "bg-[#FB2E86]/10 text-[#FB2E86]",
      date: "Mar 05, 2026",
    },
  ];

  const topProducts = [
    {
      name: "Cantilever Chair",
      sold: 432,
      revenue: "$18,144",
      image:
        "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=80&h=80&fit=crop",
    },
    {
      name: "Modern Sofa Set",
      sold: 287,
      revenue: "$129,150",
      image:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=80&h=80&fit=crop",
    },
    {
      name: "Wooden Side Table",
      sold: 198,
      revenue: "$16,830",
      image:
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=80&h=80&fit=crop",
    },
    {
      name: "Office Chair Pro",
      sold: 165,
      revenue: "$37,950",
      image:
        "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=80&h=80&fit=crop",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#151875]">Dashboard</h1>
          <p className="text-[#8A8FB9] text-sm mt-1">
            Welcome back! Here's what's happening with your store today.
          </p>
        </div>
        <div className="flex gap-3">
          <select className="border border-gray-200 px-4 py-2 rounded-lg text-sm outline-none text-[#8A8FB9] focus:border-[#FB2E86] bg-white">
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>Last 90 Days</option>
            <option>This Year</option>
          </select>
          <button className="bg-[#FB2E86] text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-[#e02a78] transition-all shadow-md">
            Download Report
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className={`bg-white rounded-xl p-6 shadow-sm hover:shadow-lg ${stat.shadowColor} transition-all duration-300 hover:-translate-y-1`}
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}
                >
                  <Icon size={22} className="text-white" />
                </div>
                <span
                  className={`flex items-center gap-1 text-sm font-medium ${
                    stat.isUp ? "text-[#19D16F]" : "text-[#FB2E86]"
                  }`}
                >
                  {stat.isUp ? (
                    <FiArrowUpRight size={16} />
                  ) : (
                    <FiArrowDownRight size={16} />
                  )}
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-[#151875]">{stat.value}</p>
              <p className="text-sm text-[#8A8FB9] mt-1">{stat.title}</p>
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-[#151875]">Recent Orders</h2>
            <Link
              to="/dashboard/orders"
              className="text-sm text-[#FB2E86] hover:underline"
            >
              View All →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left text-xs font-semibold text-[#8A8FB9] uppercase tracking-wider pb-3">
                    Order ID
                  </th>
                  <th className="text-left text-xs font-semibold text-[#8A8FB9] uppercase tracking-wider pb-3">
                    Customer
                  </th>
                  <th className="text-left text-xs font-semibold text-[#8A8FB9] uppercase tracking-wider pb-3 hidden sm:table-cell">
                    Product
                  </th>
                  <th className="text-left text-xs font-semibold text-[#8A8FB9] uppercase tracking-wider pb-3">
                    Amount
                  </th>
                  <th className="text-left text-xs font-semibold text-[#8A8FB9] uppercase tracking-wider pb-3">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order, index) => (
                  <tr
                    key={index}
                    className="border-b border-gray-50 hover:bg-[#F6F7FB] transition-colors"
                  >
                    <td className="py-3.5 text-sm font-medium text-[#151875]">
                      {order.id}
                    </td>
                    <td className="py-3.5 text-sm text-[#8A8FB9]">
                      {order.customer}
                    </td>
                    <td className="py-3.5 text-sm text-[#8A8FB9] hidden sm:table-cell">
                      {order.product}
                    </td>
                    <td className="py-3.5 text-sm font-medium text-[#151875]">
                      {order.amount}
                    </td>
                    <td className="py-3.5">
                      <span
                        className={`px-3 py-1 text-xs font-medium rounded-full ${order.statusColor}`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-[#151875]">Top Products</h2>
            <Link
              to="/dashboard/products"
              className="text-sm text-[#FB2E86] hover:underline"
            >
              View All →
            </Link>
          </div>
          <div className="space-y-4">
            {topProducts.map((product, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-3 rounded-lg hover:bg-[#F6F7FB] transition-colors cursor-pointer"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#151875] truncate">
                    {product.name}
                  </p>
                  <p className="text-xs text-[#8A8FB9]">
                    {product.sold} sold
                  </p>
                </div>
                <p className="text-sm font-bold text-[#151875]">
                  {product.revenue}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-bold text-[#151875] mb-4">
            Quick Actions
          </h2>
          <div className="space-y-3">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-[#F6F7FB] text-[#151875] text-sm font-medium hover:bg-[#FB2E86]/10 hover:text-[#FB2E86] transition-all">
              <FiPackage size={18} />
              Add New Product
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-[#F6F7FB] text-[#151875] text-sm font-medium hover:bg-[#7E33E0]/10 hover:text-[#7E33E0] transition-all">
              <FiEye size={18} />
              View Reports
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-[#F6F7FB] text-[#151875] text-sm font-medium hover:bg-[#19D16F]/10 hover:text-[#19D16F] transition-all">
              <FiUsers size={18} />
              Manage Customers
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="md:col-span-2 bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-bold text-[#151875] mb-4">
            Recent Activity
          </h2>
          <div className="space-y-4">
            {[
              {
                action: "New order received",
                detail: "#ORD-7891 from John Smith",
                time: "2 min ago",
                dot: "bg-[#19D16F]",
              },
              {
                action: "Product stock low",
                detail: "Cantilever Chair - only 5 left",
                time: "15 min ago",
                dot: "bg-[#FF9100]",
              },
              {
                action: "Order shipped",
                detail: "#ORD-7889 to Mike Wilson",
                time: "1 hour ago",
                dot: "bg-[#7E33E0]",
              },
              {
                action: "New review posted",
                detail: "★★★★★ on Modern Sofa Set",
                time: "2 hours ago",
                dot: "bg-[#FFC107]",
              },
              {
                action: "Customer signed up",
                detail: "Emily Davis created an account",
                time: "3 hours ago",
                dot: "bg-[#FB2E86]",
              },
            ].map((activity, i) => (
              <div
                key={i}
                className="flex items-start gap-3 pl-4 relative"
              >
                <span
                  className={`absolute left-0 top-1.5 w-2 h-2 rounded-full ${activity.dot}`}
                ></span>
                {i < 4 && (
                  <span className="absolute left-[3px] top-4 w-0.5 h-full bg-gray-100"></span>
                )}
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#151875]">
                    {activity.action}
                  </p>
                  <p className="text-xs text-[#8A8FB9]">{activity.detail}</p>
                </div>
                <p className="text-xs text-[#8A8FB9] shrink-0 mt-0.5">
                  {activity.time}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
