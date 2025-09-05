// src/Controller/message.controller.js
import { Message } from "../Model/message.model.js";

// Get past messages between two users
export const getMessages = async (req, res) => {
  const userId = req.user._id;
  const { chatUserId } = req.params;

  try {
    const messages = await Message.find({
      $or: [
        { senderId: userId, recipientId: chatUserId },
        { senderId: chatUserId, recipientId: userId }
      ]
    }).sort({ createdAt: 1 }); // oldest first

    res.json({ messages });
  } catch (err) {
    res.status(500).json({ message: "Error fetching messages", error: err.message });
  }
};

// Save a new message to DB
export const saveMessage = async (req, res) => {
  const senderId = req.user._id;
  const { recipientId, content } = req.body;

  try {
    const message = await Message.create({ senderId, recipientId, content });
    res.status(201).json({ message });
  } catch (err) {
    res.status(500).json({ message: "Error saving message", error: err.message });
  }
};
