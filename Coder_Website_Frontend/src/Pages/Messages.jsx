import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MessageSquare } from "lucide-react";

export default function Messages() {
  const [connections, setConnections] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchConnections = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("http://localhost:8000/api/connection", {
        method: "GET",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) throw new Error("Failed to fetch connections");

      const data = await response.json();
      setConnections(data.data || []);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  return (
    <div className="p-6 bg-gray-900 rounded-lg shadow-lg text-white min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Messages</h1>

      {loading ? (
        <p className="text-gray-400">Loading connections...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : connections.length === 0 ? (
        <p className="text-gray-400">No connections yet. Start connecting to chat 🚀</p>
      ) : (
        <div className="grid gap-4">
          {connections.map((user) => (
            <div
              key={user._id}
              className="flex items-center justify-between bg-gray-800 p-4 rounded-lg hover:bg-gray-700 transition"
            >
              {/* Avatar + Info */}
              <div className="flex items-center gap-4">
                <img
                  src={user.avatar || "https://placehold.co/50x50"}
                  alt={user.username}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-semibold text-lg">{user.username}</h3>
                  <p className="text-sm text-gray-400">
                    {user.bio || "No bio available"}
                  </p>
                </div>
              </div>

              {/* Message Icon → redirect to ChatBox */}
              <Link
                to={`/messages/${user._id}`}
                className="text-purple-400 hover:text-pink-400 transition"
              >
                <MessageSquare size={24} />
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
