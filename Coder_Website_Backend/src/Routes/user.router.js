import { Router } from "express";
import { 
  login,
  logout,
  register,
  getProfile,
  discoverUsers,
  updateProfile,
  getCurrentUser
} from "../Controller/user.controller.js";
import { verifyJWT } from "../Middleware/auth.middleware.js";
import {upload} from "../Middleware/multer.middleware.js";

const router = Router();

// Auth
router.post("/register", register);
router.post("/login", login);
router.post("/logout", verifyJWT, logout);

// Profile + Discover
router.get("/discover", verifyJWT, discoverUsers);
router.get("/me",verifyJWT,getCurrentUser);
router.get("/:userId", getProfile);

// ✅ New: Upload avatar & cover
router.put(
  "/update-profile",
  verifyJWT,
  upload.fields([
    { name: "avatar", maxCount: 1 },
    { name: "coverImage", maxCount: 1 },
  ]),
  updateProfile
);

export default router;
