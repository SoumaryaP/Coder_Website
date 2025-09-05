// filepath: d:\start with puchkii once again\Coders_Website\Coder_Website_Backend\src\Controller\user.controller.js

import { ApiError } from "../Utils/ApiError.js";
import { ApiResponse } from "../Utils/ApiResponse.js";
import { asyncHandler } from "../Utils/asyncHandler.js";
import { User } from "../Model/user.model.js";
import {uploadOnCloudinary} from "../Cloudinary/cloudinary.js";

const generateAcessAndRefreshToken = async (userId) => {
  try {
    const user = await User.findById(userId);
    if (!user) {
      throw new ApiError(401, "User not found");
    }
    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();

    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });

    return { accessToken, refreshToken };
  } catch (error) {
    throw new ApiError(500, "Internal Server Error");
  }
};

// ✅ Register
const register = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;

  if ([email, password, username].some((field) => !field?.trim())) {
    throw new ApiError(400, "All fields are required");
  }

  const existedUser = await User.findOne({
    $or: [{ username }, { email }],
  });

  if (existedUser) {
    throw new ApiError(409, "User with email or username already exists");
  }

  const user = await User.create({
    username: username.toLowerCase(),
    email,
    password,
  });

  const createdUser = await User.findById(user._id).select(
    "-password -refreshToken"
  );

  if (!createdUser) {
    throw new ApiError(500, "Something went wrong while registering the user");
  }

  return res
    .status(201)
    .json(new ApiResponse(201, createdUser, "User registered successfully"));
});

// ✅ Login
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email) {
    throw new ApiError(400, "Email is required");
  }

  const user = await User.findOne({
    email,
  });

  if (!user) {
    throw new ApiError(404, "User does not exist");
  }

  const isPasswordValid = await user.isPasswordCorrect(password);
  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid credentials");
  }

  const { accessToken, refreshToken } =
    await generateAcessAndRefreshToken(user._id);
  const loggedInUser = await User.findById(user._id).select(
    "-password -refreshToken"
  );

  const options = {
    httpOnly: true,
    secure: true,
  };

  return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(
      new ApiResponse(
        200,
        { user: loggedInUser, accessToken, refreshToken },
        "User logged in successfully"
      )
    );
});

// ✅ Logout
const logout = asyncHandler(async (req, res) => {
  await User.findByIdAndUpdate(req.user._id, {
    $unset: {
      refreshToken: 1,
    },
  });

  const options = {
    httpOnly: true,
    secure: true,
  };

  return res
    .status(200)
    .clearCookie("accessToken", options)
    .clearCookie("refreshToken", options)
    .json(new ApiResponse(200, {}, "User logged out successfully"));
});

// ✅ Fetch Profile
// user.controller.js
 const getProfile = asyncHandler(async (req, res) => {
  const { userId } = req.params;

  const user = await User.findById(userId)
    .select("-password -refreshToken")
    .lean(); // convert to plain object

  if (!user) throw new ApiError(404, "User not found");

  // Add connection/follow counts
  user.connectionsCount = user.connections?.length || 0;
  user.followersCount = user.followers?.length || 0;
  user.followingCount = user.following?.length || 0;

  res.json(new ApiResponse(200, user, "Profile fetched"));
});
export const discoverUsers = async (req, res) => {
  try {
    const userId = req.user._id;

    // Make sure connections array exists
    const connections = (req.user.connections || []).map(id => mongoose.Types.ObjectId(id));

    const users = await User.find({
      _id: { $ne: userId, $nin: connections }
    }).select("username avatar bio");

    res.json({ users });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch discover users" });
  }
};

export const updateProfile = async (req, res) => {
  try {
    let avatarUrl = null;
    let coverUrl = null;

    // ✅ Avatar upload
    if (req.files?.avatar) {
      const localPath = req.files.avatar[0].path;
      const uploadRes = await uploadOnCloudinary(localPath);
      avatarUrl = uploadRes?.secure_url;
    }

    // ✅ Cover upload
    if (req.files?.coverImage) {
      const localPath = req.files.coverImage[0].path;
      const uploadRes = await uploadOnCloudinary(localPath);
      coverUrl = uploadRes?.secure_url;
    }

    // ✅ Updates object
    const updates = {
      ...(avatarUrl && { avatar: avatarUrl }),
      ...(coverUrl && { coverImage: coverUrl }),
    };

    // ✅ Add bio if provided
    if (req.body.bio !== undefined) {
      updates.bio = req.body.bio;
    }

    // ✅ Save user
    const updatedUser = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
    }).select("-password -refreshToken");

    res.json(new ApiResponse(200, updatedUser, "Profile updated successfully"));
  } catch (error) {
    console.error("❌ Update profile error:", error);
    throw new ApiError(500, "Failed to update profile");
  }
};

// ✅ Get current logged-in user
export const getCurrentUser = asyncHandler(async (req, res) => {
  if (!req.user) {
    throw new ApiError(401, "Not authenticated");
  }

  const user = await User.findById(req.user._id).select(
    "-password -refreshToken"
  );

  if (!user) throw new ApiError(404, "User not found");

  res.json(new ApiResponse(200, user, "Current user fetched successfully"));
});




export { register, login, logout, getProfile };
