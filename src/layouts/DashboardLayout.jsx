import React, { useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import SideBar from "../components/dashboard/SideBar";
import AdminHeader from "../components/dashboard/AdminHeader";

function DashboardLayout() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // Redirect to login if not authenticated
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Redirect to home if not admin
  if (role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="flex min-h-screen bg-[#F6F7FB]">
      <SideBar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <AdminHeader />
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
