import React from "react";
import { Outlet } from "react-router-dom";
import SideBar from "../Components/SideBar.jsx";
import Loading from "../Components/Loading.jsx";
import { useSelector } from "react-redux";

export default function Layout() {
  const user = useSelector((state) => state.auth.user);

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black text-white">
        <Loading />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-black text-white">
      {/* Sidebar always visible */}
      <div className="w-64 bg-gray-900 border-r border-gray-800 fixed top-0 left-0 h-full">
        <SideBar />
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 ml-64">
      

        {/* Nested Routes */}
        <Outlet />
      </div>
    </div>
  );
}
