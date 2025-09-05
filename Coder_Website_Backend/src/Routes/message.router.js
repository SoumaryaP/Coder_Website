// Corrected Message Router – message.router.js

import express from "express";
import { Message } from "../Model/message.model.js";

const router = express.Router();

// Get messages between current user and chatUser
router.get("/:chatUserId", async (req, res) => {
  const { currentUserId } = req.query;
  const { chatUserId } = req.params;

  if (!currentUserId || !chatUserId) return res.status(400).json({ error: "Missing IDs" });

  try {
    const messages = await Message.find({
      $or: [
        { sender: currentUserId, recipient: chatUserId }, // Match fields from your Mongoose schema
        { sender: chatUserId, recipient: currentUserId },
      ],
    }).sort({ createdAt: 1 });

    res.json({ messages });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;