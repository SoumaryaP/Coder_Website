import React, { useState, useEffect } from "react";

export default function Connections({ currentUserId }) {
  const [activeTab, setActiveTab] = useState("connections");
  const [connections, setConnections] = useState([]);
  const [counts, setCounts] = useState({ connections: 0, pending: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchCounts = async () => {
    try {
      const resConnections = await fetch("http://localhost:8000/api/connection", { credentials: "include" });
      const connectionsData = await resConnections.json();

      const resPending = await fetch("http://localhost:8000/api/connection/pending", { credentials: "include" });
      const pendingData = await resPending.json();

      setCounts({
        connections: connectionsData.data?.length || 0,
        pending: pendingData.data?.length || 0,
      });
    } catch (err) {
      console.error("Error fetching counts:", err);
    }
  };

  const fetchUsers = async (tab) => {
    setLoading(true);
    setError("");
    try {
      const endpoint = tab === "pending" ? "/api/connection/pending" : "/api/connection";
      const res = await fetch(`http://localhost:8000${endpoint}`, { credentials: "include" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to fetch");
      setConnections(data.data || []);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (requestId) => {
    const res = await fetch("http://localhost:8000/api/connection/accept", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ requestId }),
    });
    const data = await res.json();
    if (res.ok) {
      fetchCounts();
      fetchUsers(activeTab);
    } else {
      alert(data.message || "Failed");
    }
  };

  const handleReject = async (requestId) => {
    const res = await fetch("http://localhost:8000/api/connection/reject", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ requestId }),
    });
    const data = await res.json();
    if (res.ok) {
      fetchCounts();
      fetchUsers(activeTab);
    } else {
      alert(data.message || "Failed");
    }
  };

  useEffect(() => {
    fetchCounts();
    fetchUsers(activeTab);
  }, [activeTab]);

  return (
    <div className="p-6 bg-gray-900 min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-6 text-purple-400">Connections</h1>

      {/* Tabs */}
      <div className="flex gap-4 mb-6 flex-wrap">
        {[
          { key: "connections", label: "Connections", count: counts.connections },
          { key: "pending", label: "Pending Requests", count: counts.pending },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2
              ${activeTab === tab.key ? "bg-purple-600 text-white shadow-lg" : "bg-gray-800 text-gray-300 hover:bg-gray-700"}`}
          >
            {tab.label}
            <span className="bg-gray-700 text-xs px-2 py-0.5 rounded-full">{tab.count}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      {loading ? (
        <p className="text-gray-400 text-center">Loading...</p>
      ) : error ? (
        <p className="text-red-500 text-center">{error}</p>
      ) : connections.length === 0 ? (
        <p className="text-gray-400 text-center">No {activeTab} found.</p>
      ) : (
        <div className="grid gap-4">
          {activeTab === "connections"
            ? connections
                .filter(user => user && user._id)
                .map((user) => (
                  <div
                    key={user._id}
                    className="flex items-center gap-4 bg-gray-800/80 backdrop-blur-md p-4 rounded-xl shadow hover:scale-[1.01] transition-transform duration-200"
                  >
                    <img
                      src={user.avatar || "https://via.placeholder.com/40"}
                      alt={user.username}
                      className="w-12 h-12 rounded-full object-cover border-2 border-purple-500"
                    />
                    <div>
                      <h3 className="font-semibold text-purple-400">{user.username}</h3>
                      <p className="text-sm text-gray-400">{user.email}</p>
                    </div>
                  </div>
                ))
            : connections
                .filter(conn => conn?.requester?._id)
                .map((conn) => (
                  <div
                    key={conn._id}
                    className="flex items-center justify-between bg-gray-800/80 backdrop-blur-md p-4 rounded-xl shadow hover:scale-[1.01] transition-transform duration-200"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={conn.requester.avatar || "https://via.placeholder.com/40"}
                        alt={conn.requester.username}
                        className="w-12 h-12 rounded-full object-cover border-2 border-purple-500"
                      />
                      <div>
                        <h3 className="font-semibold text-purple-400">{conn.requester.username}</h3>
                        <p className="text-sm text-gray-400">{conn.requester.email}</p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleAccept(conn._id)}
                        className="px-4 py-1 bg-green-600 rounded-full hover:bg-green-500 transition-all duration-200 shadow"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => handleReject(conn._id)}
                        className="px-4 py-1 bg-red-600 rounded-full hover:bg-red-500 transition-all duration-200 shadow"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
        </div>
      )}
    </div>
  );
}
