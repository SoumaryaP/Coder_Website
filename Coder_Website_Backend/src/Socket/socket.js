// Socket.IO – socket.js (Corrected)

import { Server } from "socket.io";
import { Message } from "../Model/message.model.js";

let io;
const userSocketMap = {}; // { userId: [socketId1, socketId2, ...] }

export const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: ["http://localhost:5173"],
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    console.log("A user connected with socket ID:", socket.id);

    socket.on("register", (userId) => {
      if (!userId) return;

      // Initialize the array if it doesn't exist
      if (!userSocketMap[userId]) {
        userSocketMap[userId] = [];
      }
      
      // ✨ Key Correction: Only add the socket ID if it's not already in the array
      if (!userSocketMap[userId].includes(socket.id)) {
        userSocketMap[userId].push(socket.id);
      }

      console.log(`User registered: ${userId} with sockets:`, userSocketMap[userId]);
    });

    socket.on("send_message", async ({ senderId, recipientId, content }) => {
      if (!senderId || !recipientId || !content) return;
      try {
        const message = await Message.create({ sender: senderId, recipient: recipientId, content });
        console.log("Message saved:", message);

        const senderSocketIds = userSocketMap[senderId] || [];
        const recipientSocketIds = userSocketMap[recipientId] || [];

        // Send confirmation to all of the sender's online sockets
        senderSocketIds.forEach(socketId => {
          io.to(socketId).emit("receive_message", message);
        });
        console.log(`Sent confirmation to all sender sockets: ${senderSocketIds}`);

        // Send the message to all of the recipient's online sockets
        recipientSocketIds.forEach(socketId => {
          if (socketId !== socket.id) {
            io.to(socketId).emit("receive_message", message);
          }
        });
        console.log(`Sent message to all recipient sockets: ${recipientSocketIds}`);
      } catch (err) {
        console.error("Error saving message:", err);
      }
    });

    socket.on("disconnect", () => {
      console.log("User disconnected with socket ID:", socket.id);
      for (const userId in userSocketMap) {
        userSocketMap[userId] = userSocketMap[userId].filter(
          (id) => id !== socket.id
        );
        if (userSocketMap[userId].length === 0) {
          delete userSocketMap[userId];
          console.log(`User ${userId} fully disconnected.`);
        }
      }
    });
  });
};