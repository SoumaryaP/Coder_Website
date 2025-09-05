import express from "express";
import {
  createPost,
  getAllPosts,
  editPost,
  toggleLike,
  addComment,
} from "../Controller/post.controller.js";
import { verifyJWT } from "../Middleware/auth.middleware.js";
import { upload } from "../Middleware/multer.middleware.js";

const router = express.Router();

// ✅ Create post with optional image (requires login)
router.post("/", verifyJWT, upload.single("postImage"), createPost);

// ✅ Fetch posts (requires login)
router.get("/", verifyJWT, getAllPosts);

// ✅ Edit post
router.put("/:postId", verifyJWT, editPost);

// ✅ Like/unlike
router.post("/:postId/like", verifyJWT, toggleLike);

// ✅ Comment
router.post("/:postId/comment", verifyJWT, addComment);

export default router;
