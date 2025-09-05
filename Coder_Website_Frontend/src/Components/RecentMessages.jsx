import React, { useEffect, useState } from "react";

export default function RecentMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/messages/recent", {
          method: "GET",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch messages");
        }

        const data = await response.json();
        setMessages(data.data || []);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, []);

  if (loading) {
    return <p className="text-gray-400">Loading recent messages...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  return (
    <div className="w-80 bg-gray-900 border-l border-gray-800 p-4 rounded-lg">
      <h2 className="text-xl font-bold mb-4">Recent Messages</h2>
      <div className="space-y-4">
        {messages.length === 0 ? (
          <p className="text-gray-400">No recent messages.</p>
        ) : (
          messages.map((msg) => (
            <div
              key={msg._id}
              className="bg-gray-800 p-3 rounded-lg shadow hover:bg-gray-700 transition"
            >
              <h3 className="font-semibold text-purple-400">
                {msg.from || "Unknown"}
              </h3>
              <p className="text-gray-300 text-sm mt-1 truncate">
                {msg.message}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
