import express from "express";
import {
  sendConnectionRequest,
  acceptConnectionRequest,
  rejectConnectionRequest,
  getConnections,
  getPendingRequests,
  getConnectionsCount,getConnectionStatus
} from "../Controller/connection.controller.js";
import { verifyJWT } from "../Middleware/auth.middleware.js";

const router = express.Router();

router.post("/send", verifyJWT, sendConnectionRequest);
router.post("/accept", verifyJWT, acceptConnectionRequest);
router.post("/reject", verifyJWT, rejectConnectionRequest);
router.get("/", verifyJWT, getConnections);
router.get("/pending", verifyJWT, getPendingRequests);
router.get("/counts", verifyJWT, getConnectionsCount);
router.get("/status/:userId", verifyJWT, getConnectionStatus);


export default router;
