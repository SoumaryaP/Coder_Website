import React, { useState } from "react";
import axios from "axios";

function CreatePost() {
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null); // file instead of string
  const [preview, setPreview] = useState(""); // for showing preview
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) {
      setPreview(URL.createObjectURL(file)); // temporary preview
    } else {
      setPreview("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("content", content);
      if (image) formData.append("postImage", image);

      const res = await axios.post("http://localhost:8000/api/post", formData, {
        withCredentials: true, // send JWT cookies
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setMessage(res.data.message || "✅ Post created successfully!");
      setContent("");
      setImage(null);
      setPreview("");
    } catch (error) {
      console.error(error);
      setMessage(
        error.response?.data?.message || "❌ Failed to create post. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-black via-gray-900 to-purple-900">
      <div className="bg-gradient-to-br from-gray-800 via-gray-900 to-black p-6 rounded-2xl shadow-2xl w-full max-w-md border border-purple-600">
        <h2 className="text-3xl font-bold text-center mb-4 text-purple-400">
          ✨ Create Post
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Content */}
          <textarea
            className="w-full border border-purple-500 bg-black text-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 outline-none placeholder-gray-500"
            rows="4"
            placeholder="What's on your mind?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />

          {/* Image Upload */}
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full text-gray-200"
          />

          {/* Preview Image */}
          {preview && (
            <div className="mt-2">
              <img
                src={preview}
                alt="preview"
                className="w-full h-48 object-cover rounded-lg border border-purple-600 shadow-md"
              />
            </div>
          )}

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition shadow-lg font-semibold"
          >
            {loading ? "Posting..." : "Create Post"}
          </button>
        </form>

        {/* Message */}
        {message && (
          <p className="mt-4 text-center text-sm text-purple-300">{message}</p>
        )}
      </div>
    </div>
  );
}

export default CreatePost;
