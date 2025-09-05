import React from "react";
import Posts from "../Components/Posts";
import RecentMessages from "../Components/RecentMessages";

export default function Feed() {
  return (
    <div className="flex flex-col lg:flex-row gap-6 max-w-7xl mx-auto p-4 animate-fadeIn">
      
      {/* Main Feed */}
      <div className="flex-1 space-y-6 overflow-y-auto max-h-screen pr-2 scrollbar-thin scrollbar-thumb-purple-600 scrollbar-track-gray-900">
        <div className="bg-gray-800/50 p-6 rounded-2xl shadow-lg border border-gray-700">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-3xl font-extrabold text-white">Feed</h1>
            <button className="bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white font-semibold py-2 px-6 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105">
              Create Post
            </button>
          </div>
        </div>
        <Posts />
      </div>

      {/* Sidebar - Recent Messages */}
      <div className="hidden lg:flex lg:flex-col w-80 flex-shrink-0 space-y-4 sticky top-4">
        <h2 className="text-2xl font-bold text-purple-400 drop-shadow-[0_0_2px_rgba(192,132,252,0.8)] animate-pulse">Recent Messages</h2>
        <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 p-4 rounded-xl shadow-lg space-y-3 overflow-y-auto max-h-[calc(100vh-4rem)] scrollbar-thin scrollbar-thumb-purple-600 scrollbar-track-gray-800 transition-all duration-300 ease-in-out transform hover:border-purple-600">
          <RecentMessages />
        </div>
      </div>
    </div>
  );
}