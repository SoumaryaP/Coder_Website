import React, { useState, useEffect, useRef } from "react";
import socket from "../Socket.js";
import { SendHorizonal } from "lucide-react";

export default function ChatBox({ currentUserId, chatUserId, chatUserName }) {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef();

  // Connect socket
  useEffect(() => {
    if (!currentUserId) return;

    socket.connect();
    socket.emit("register", currentUserId);

    const handleReceiveMessage = (message) => {
      setMessages((prev) => [...prev, message]);
    };

    socket.on("receive_message", handleReceiveMessage);

    return () => {
      socket.off("receive_message", handleReceiveMessage);
    };
  }, [currentUserId]);

  // Fetch previous messages
  useEffect(() => {
    if (!currentUserId || !chatUserId) {
      setMessages([]);
      return;
    }

    const fetchMessages = async () => {
      try {
        const res = await fetch(
          `http://localhost:8000/api/message/${chatUserId}?currentUserId=${currentUserId}`,
          { credentials: "include" }
        );
        const data = await res.json();
        setMessages(data.messages || []);
      } catch (err) {
        console.error("Failed to fetch messages:", err);
      }
    };

    fetchMessages();
  }, [chatUserId, currentUserId]);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!newMessage.trim() || !currentUserId || !chatUserId) return;

    const messageData = {
      senderId: currentUserId,
      recipientId: chatUserId,
      content: newMessage.trim(),
    };

    setMessages((prev) => [
      ...prev,
      {
        sender: currentUserId,
        recipient: chatUserId,
        content: newMessage.trim(),
        createdAt: new Date().toISOString(),
      },
    ]);

    socket.emit("send_message", messageData);
    setNewMessage("");
  };

  return (
    <div className="flex flex-col h-screen w-full bg-black text-white mt-20">
      {/* Header */}
      <div className="flex items-center px-4 py-3 bg-gray-900 text-violet-400 border-b border-gray-800 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-violet-400 font-bold">
            {chatUserName?.[0] || "U"}
          </div>
          <div>
            <p className="font-semibold">{chatUserName || "User"}</p>
            <p className="text-xs text-violet-300">Online</p>
          </div>
        </div>
      </div>

      {/* Messages (scrollable only here ✅) */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
  {messages.map((msg, idx) => (
    <div
      key={idx}
      className={`flex flex-col max-w-[70%] ${
        msg.sender === currentUserId
          ? "self-end items-end"
          : "self-start items-start"
      }`}
    >
      <div
        className={`px-4 py-2 rounded-2xl text-sm break-words ${
          msg.sender === currentUserId
            ? "bg-violet-600 text-white rounded-br-none"
            : "bg-gray-800 text-gray-200 rounded-bl-none"
        }`}
      >
        {msg.content}
      </div>
      <span className="text-[10px] text-gray-400 mt-1">
        {new Date(msg.createdAt || Date.now()).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </span>
    </div>
  ))}
  <div ref={messagesEndRef} />
</div>

      {/* Input */}
      <div className="p-3 border-t border-gray-800 bg-gray-900 flex items-center gap-2">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Type a message..."
          className="flex-1 px-4 py-2 rounded-full border border-violet-600 bg-black text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
        />
        <button
          onClick={sendMessage}
          className="p-3 bg-violet-600 hover:bg-violet-700 text-white rounded-full transition"
        >
          <SendHorizonal size={20} />
        </button>
      </div>
    </div>
  );
}
