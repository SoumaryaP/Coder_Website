import { Connection } from "../Model/connection.model.js";
import { User } from "../Model/user.model.js";
import { ApiResponse } from "../Utils/ApiResponse.js";
// ✅ Send a connection request
export const sendConnectionRequest = async (req, res) => {
  try {
    const requesterId = req.user._id.toString();
    const { recipientId, receiverId } = req.body;
    const targetId = (recipientId || receiverId || "").toString();

    if (!targetId) {
      return res.status(400).json({ message: "Recipient ID is required" });
    }

    if (requesterId === targetId) {
      return res.status(400).json({ message: "You cannot connect with yourself." });
    }

    // Check if connection already exists in either direction
    const existing = await Connection.findOne({
      $or: [
        { requester: requesterId, recipient: targetId },
        { requester: targetId, recipient: requesterId },
      ],
    });

    if (existing) {
      if (existing.status === "pending" || existing.status === "accepted") {
        return res.status(400).json({ message: "Connection request already sent." });
      }

      if (existing.status === "rejected") {
        // Re-send the request by updating status
        existing.status = "pending";
        await existing.save();
        return res.status(200).json({ message: "Connection request re-sent.", connection: existing });
      }
    }

    // No existing connection → create new
    const connection = await Connection.create({
      requester: requesterId,
      recipient: targetId,
      status: "pending",
    });

    res.status(201).json({ message: "Connection request sent.", connection });
  } catch (err) {
    console.error("❌ sendConnectionRequest error:", err);
    res.status(500).json({ message: "Error sending connection request", error: err.message });
  }
};



// ✅ Accept a connection request
export const acceptConnectionRequest = async (req, res) => {
  try {
    const { requestId } = req.body;

    const connection = await Connection.findByIdAndUpdate(
      requestId,
      { status: "accepted" },
      { new: true }
    ).populate("requester recipient", "username email avatar");

    res.json({ message: "Connection request accepted.", connection });
  } catch (err) {
    res.status(500).json({ message: "Error accepting request", error: err.message });
  }
};

// ✅ Reject a connection request
export const rejectConnectionRequest = async (req, res) => {
  try {
    const { requestId } = req.body;

    const connection = await Connection.findByIdAndUpdate(
      requestId,
      { status: "rejected" },
      { new: true }
    );

    res.json({ message: "Connection request rejected.", connection });
  } catch (err) {
    res.status(500).json({ message: "Error rejecting request", error: err.message });
  }
};

// ✅ Get all connections of logged-in user
// Corrected getConnections function
// Corrected getConnections function in connection.controller.js
// connection.controller.js
export const getConnections = async (req, res) => {
  try {
    const userId = req.user._id;

    const connections = await Connection.find({
      $or: [
        { requester: userId, status: "accepted" },
        { recipient: userId, status: "accepted" },
      ],
    })
      .populate("requester", "username email avatar _id")
      .populate("recipient", "username email avatar _id");

    // ✅ Deduplicate by userId
    const connectedUsers = [];
    const seen = new Set();

    connections.forEach(conn => {
      const other =
        conn.requester._id.toString() === userId.toString()
          ? conn.recipient
          : conn.requester;

      if (other && !seen.has(other._id.toString())) {
        seen.add(other._id.toString());
        connectedUsers.push(other);
      }
    });

    res.json({ data: connectedUsers });
  } catch (err) {
    res.status(500).json({ message: "Error fetching connections", error: err.message });
  }
};


// ✅ Get pending requests
export const getPendingRequests = async (req, res) => {
  try {
    const userId = req.user._id;

    const pending = await Connection.find({
      recipient: userId,
      status: "pending",
    }).populate("requester", "username email avatar");

    res.json({ data: pending }); // wrap in `data`
  } catch (err) {
    res.status(500).json({ message: "Error fetching pending requests", error: err.message });
  }
};

export const getConnectionsCount = async (req, res) => {
  const userId = req.user._id;

  // Total connections
  const connections = await Connection.find({
    $or: [{ requester: userId, status: "accepted" }, { recipient: userId, status: "accepted" }]
  });

  // Pending requests
  const pending = await Connection.find({ recipient: userId, status: "pending" });

  res.json(new ApiResponse(200, { connections, pending }, "Counts fetched"));
};

export const getConnectionStatus = async (req, res) => {
  try {
    const { userId } = req.params;
    const currentUserId = req.user._id;

    // Check if already connected
    const connected = await Connection.findOne({
      $or: [
        { requester: currentUserId, receiver: userId, status: "accepted" },
        { requester: userId, receiver: currentUserId, status: "accepted" },
      ],
    });

    if (connected) {
      return res.json(new ApiResponse(200, { status: "connected" }));
    }

    // Check if request pending
    const pending = await Connection.findOne({
      $or: [
        { requester: currentUserId, receiver: userId, status: "pending" },
        { requester: userId, receiver: currentUserId, status: "pending" },
      ],
    });

    if (pending) {
      return res.json(new ApiResponse(200, { status: "pending" }));
    }

    // Else, no connection
    return res.json(new ApiResponse(200, { status: "none" }));
  } catch (error) {
    console.error("❌ getConnectionStatus error:", error);
    return res.status(500).json(new ApiResponse(500, null, "Failed to fetch connection status"));
  }
};

