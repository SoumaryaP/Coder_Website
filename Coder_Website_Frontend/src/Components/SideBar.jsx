import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Home,
  Users,
  MessageSquare,
  Compass,
  PlusCircle,
  LogOut,
  User,
  Settings,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/authSlice";

export default function SideBar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const handleLogout = async () => {
    try {
      // Call backend logout API
      await fetch("http://localhost:8000/api/user/logout", {
        method: "POST",
        credentials: "include",
      });

      // Clear redux state
      dispatch(logout());

      // Redirect to home/login
      navigate("/");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-800">
        <h1 className="text-xl font-bold text-purple-400">CodeMitra</h1>
      </div>

      {/* Navigation Links */}
      <nav className="flex flex-col gap-4 p-4">
        <Link
          to="/feed"
          className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-800 transition"
        >
          <Home size={20} /> Feed
        </Link>
        <Link
          to="/connections"
          className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-800 transition"
        >
          <Users size={20} /> Connections
        </Link>
        <Link
          to="/messages"
          className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-800 transition"
        >
          <MessageSquare size={20} /> Messages
        </Link>
        <Link
          to="/discover"
          className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-800 transition"
        >
          <Compass size={20} /> Discover
        </Link>

        {/* Dynamic Profile Routes */}
        {user && (
          <>
            <Link
              to={`/profile/${user._id}`}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-800 transition"
            >
              <User size={20} /> Profile
            </Link>

            <Link
              to="/settings"
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-800 transition"
            >
              <Settings size={20} /> Profile Settings
            </Link>
          </>
        )}

        <Link
          to="/create-post"
          className="flex items-center gap-3 p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold shadow-lg hover:scale-105 hover:shadow-pink-500/40 transition-all duration-300"
        >
          <PlusCircle size={20} /> Create Post
        </Link>
      </nav>

      {/* Logout at Bottom */}
      <div className="mt-auto p-4 border-t border-gray-800">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 p-2 w-full rounded-lg hover:bg-red-600 transition"
        >
          <LogOut size={20} /> Logout
        </button>
      </div>
    </div>
  );
}
