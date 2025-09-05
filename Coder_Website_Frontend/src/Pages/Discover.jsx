import React, { useEffect, useState } from "react";

export default function Discover() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);

  // 🔹 Step 1: fetch current logged-in user
  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/user/me", {
          credentials: "include",
        });
        const data = await res.json();
        if (res.ok) {
          setCurrentUser(data.data); // ✅ your ApiResponse sends { data: user }
        } else {
          console.error("Failed to fetch current user:", data.message);
        }
      } catch (err) {
        console.error("Error fetching current user:", err);
      }
    };

    fetchCurrentUser();
  }, []);

  // 🔹 Step 2: fetch discover suggestions once currentUser is known
  useEffect(() => {
    if (!currentUser?._id) return;

    const fetchUsers = async () => {
      try {
        const res = await fetch(
          `http://localhost:8000/api/discover/${currentUser._id}`,
          { credentials: "include" }
        );
        const data = await res.json();
        if (res.ok) {
          setUsers(data.matches || []);
        } else {
          console.error("Discover failed:", data.message);
        }
      } catch (error) {
        console.error("Error fetching discover users:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [currentUser]);

  // 🔹 Step 3: connect request
  const handleConnect = async (userId) => {
    try {
      const res = await fetch("http://localhost:8000/api/connection/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ recipientId: userId }),
      });
      const data = await res.json();
      if (res.ok) {
        setUsers((prev) => prev.filter((u) => u._id !== userId));
      } else {
        alert(data.message || "Failed to send request ❌");
      }
    } catch (err) {
      console.error("Connect failed:", err);
    }
  };

  // 🔹 UI
  return (
    <div className="p-6 bg-gray-900 h-screen overflow-y-auto text-white">
      <h2 className="text-3xl font-bold mb-6 text-purple-400">Discover Users</h2>

      {loading ? (
        <p className="text-gray-400 text-center">Loading suggestions...</p>
      ) : users.length === 0 ? (
        <p className="text-gray-400 text-center">No users to discover yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => (
            <div
              key={user._id}
              className="flex flex-col items-center p-5 bg-gray-800/70 backdrop-blur-md rounded-2xl shadow-lg hover:scale-105 transition-transform duration-200 border border-gray-700"
            >
              <img
                src={user.avatar || "/default-avatar.png"}
                alt="avatar"
                className="w-16 h-16 rounded-full border-2 border-purple-500 mb-4 object-cover"
              />
              <p className="font-semibold text-purple-400 text-lg">
                {user.username}
              </p>
              <p className="text-gray-400 text-sm mb-2 text-center">
                {user.bio || "No bio yet"}
              </p>
              {user.score !== undefined && (
                <p className="text-xs text-gray-500 mb-4">
                  Match Score: {(user.score * 100).toFixed(1)}%
                </p>
              )}
              <button
                onClick={() => handleConnect(user._id)}
                className="w-full py-2 bg-purple-600 hover:bg-purple-700 rounded-full font-semibold shadow-md transition-all duration-200"
              >
                Connect
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
