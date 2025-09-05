import React, { useState, useEffect } from "react";
import ChatBox from "./ChatBox";

export default function ChatPage() {
  const [user, setUser] = useState(null); // logged-in user
  const [contacts, setContacts] = useState([]); // list of users
  const [selectedUser, setSelectedUser] = useState(null); // chat recipient

  // Fetch logged-in user
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/auth/me", {
          credentials: "include",
        });
        const data = await res.json();
        setUser(data.user);
      } catch (err) {
        console.error(err);
      }
    };
    fetchUser();
  }, []);

  // Fetch contacts
  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/users", {
          credentials: "include",
        });
        const data = await res.json();
        setContacts(data.users || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchContacts();
  }, []);

  return (
    <div className="flex gap-4 p-4">
      {/* Contacts list */}
      <div className="w-1/4 bg-gray-800 p-2 rounded text-white">
        <h2 className="text-lg font-bold mb-2">Contacts</h2>
        {contacts.map((c) => (
          <div
            key={c._id}
            onClick={() => setSelectedUser(c)}
            className={`p-2 rounded cursor-pointer mb-1 ${
              selectedUser?._id === c._id ? "bg-purple-600" : "hover:bg-gray-700"
            }`}
          >
            {c.username}
          </div>
        ))}
      </div>

      {/* Chat box */}
      <div className="flex-1">
        {user && selectedUser ? (
          <ChatBox currentUserId={user._id} chatUserId={selectedUser._id} />
        ) : (
          <div className="text-white">Select a contact to start chatting</div>
        )}
      </div>
    </div>
  );
}
