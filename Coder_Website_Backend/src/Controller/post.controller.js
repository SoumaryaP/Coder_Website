// controllers/post.controller.js
import { Post } from "../Model/post.model.js";
import { ApiError } from "../Utils/ApiError.js";
import { ApiResponse } from "../Utils/ApiResponse.js";
import { asyncHandler } from "../Utils/asyncHandler.js";
import { uploadOnCloudinary } from "../Cloudinary/cloudinary.js";
import path from "path"
// ✅ Create Post (requires login)
export const createPost = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    let imageUrl = null;
    if (req.file) {
      // get absolute path
      const localFilePath = path.resolve(req.file.path);
      console.log("Uploading file:", localFilePath);

      const uploadResult = await uploadOnCloudinary(localFilePath);
      imageUrl = uploadResult?.secure_url;
    }

    // now save post
    const post = await Post.create({
      content: req.body.content,
      image: imageUrl,
      author: req.user._id,
    });

    res.status(201).json({ success: true, message: "Post created", post });
  } catch (error) {
    console.error("❌ Create Post Error:", error);
    res.status(500).json({ success: false, message: "Post creation failed" });
  }
};
// ✅ Fetch All Posts (public, no login required)
export const getAllPosts = asyncHandler(async (req, res) => {
  const posts = await Post.aggregate([
    {
      $lookup: {
        from: "users",
        localField: "author",
        foreignField: "_id",
        as: "author",
      },
    },
    { $unwind: "$author" },
    {
      $lookup: {
        from: "users",
        localField: "comments.user",
        foreignField: "_id",
        as: "commentUsers",
      },
    },
    {
      $addFields: {
        comments: {
          $map: {
            input: "$comments",
            as: "c",
            in: {
              text: "$$c.text",
              createdAt: "$$c.createdAt",
              user: {
                $arrayElemAt: [
                  {
                    $filter: {
                      input: "$commentUsers",
                      as: "u",
                      cond: { $eq: ["$$u._id", "$$c.user"] },
                    },
                  },
                  0,
                ],
              },
            },
          },
        },
      },
    },
    { $sort: { createdAt: -1 } },
  ]);

  res.json(new ApiResponse(200, posts, "Fetched posts"));
});


// ✅ Edit Post (only if logged in & owns the post)
export const editPost = asyncHandler(async (req, res) => {
  const { postId } = req.params;
  const { content, image } = req.body;

  const post = await Post.findOneAndUpdate(
    { _id: postId, author: req.user._id },   // ✅ author check included
    { content, image },
    { new: true }
  );

  if (!post) throw new ApiError(404, "Post not found or not yours");

  res.json(new ApiResponse(200, post, "Post updated"));
});


// ✅ Like / Unlike Post (requires login)
export const toggleLike = asyncHandler(async (req, res) => {
  const { postId } = req.params;
  const post = await Post.findById(postId);
  if (!post) throw new ApiError(404, "Post not found");

  const userId = req.user._id;
  const alreadyLiked = post.likes.includes(userId);

  if (alreadyLiked) {
    post.likes.pull(userId);
  } else {
    post.likes.push(userId);
  }

  await post.save();
  res.json(
    new ApiResponse(200, post, alreadyLiked ? "Post unliked" : "Post liked")
  );
});


// ✅ Add Comment (requires login)
export const addComment = asyncHandler(async (req, res) => {
  const { postId } = req.params;
  const { text } = req.body;

  if (!text) throw new ApiError(400, "Comment text is required");

  const post = await Post.findById(postId);
  if (!post) throw new ApiError(404, "Post not found");

  post.comments.push({ user: req.user._id, text });
  await post.save();

  res.json(new ApiResponse(200, post, "Comment added"));
});
