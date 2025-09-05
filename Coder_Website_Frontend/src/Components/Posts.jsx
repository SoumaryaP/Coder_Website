import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom"; // ✅ import Link

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [commentText, setCommentText] = useState({});

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/post", {
          method: "GET",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
        });

        if (!response.ok) throw new Error("Failed to fetch posts");

        const data = await response.json();
        setPosts(data.data || []);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const handleLike = async (postId) => {
    try {
      const res = await fetch(`http://localhost:8000/api/post/${postId}/like`, {
        method: "POST",
        credentials: "include",
      });
      const data = await res.json();
      setPosts((prev) =>
        prev.map((p) => (p._id === postId ? data.data : p))
      );
    } catch (err) {
      console.error("Like failed", err);
    }
  };

  const handleComment = async (postId) => {
    if (!commentText[postId]) return;
    try {
      const res = await fetch(
        `http://localhost:8000/api/post/${postId}/comment`,
        {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: commentText[postId] }),
        }
      );
      const data = await res.json();
      setPosts((prev) =>
        prev.map((p) => (p._id === postId ? data.data : p))
      );
      setCommentText((prev) => ({ ...prev, [postId]: "" }));
    } catch (err) {
      console.error("Comment failed", err);
    }
  };

  if (loading) return <p className="text-gray-400 text-center mt-10">Loading posts...</p>;
  if (error) return <p className="text-red-500 text-center mt-10">{error}</p>;

  return (
    <div className="flex-1 max-w-2xl mx-auto px-4">
      <h2 className="text-2xl font-bold mb-6 text-purple-500">Feed</h2>
      <div className="space-y-6">
        {posts.length === 0 ? (
          <p className="text-gray-400 text-center">No posts available.</p>
        ) : (
          posts.map((post) => (
            <div
              key={post._id}
              className="bg-gray-900 p-4 rounded-xl border border-gray-800 shadow-lg hover:shadow-purple-500/50 transition-shadow duration-300"
            >
              {/* Author */}
              <div className="flex items-center gap-3 mb-3">
                <Link to={`/profile/${post.author?._id}`} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-purple-700 flex items-center justify-center text-white font-bold uppercase">
                    {post.author?.username?.[0] || "A"}
                  </div>
                  <h3 className="font-semibold text-purple-400 hover:underline">
                    {post.author?.username || "Anonymous"}
                  </h3>
                </Link>
              </div>

              {/* Content */}
              <p className="text-gray-300 mb-3">{post.content}</p>

              {/* Image */}
              {post.image && (
                <img
                  src={post.image}
                  alt="post"
                  className="w-full max-h-80 object-cover rounded-xl mb-3 border border-gray-700"
                />
              )}

              {/* Actions */}
              <div className="flex items-center justify-between mb-3">
                <button
                  onClick={() => handleLike(post._id)}
                  className="flex items-center gap-2 px-4 py-1 rounded-full bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold transition-colors"
                >
                  ❤️ {post.likes?.length || 0}
                </button>
                <span className="text-gray-400 text-sm">
                  {post.comments?.length || 0} Comments
                </span>
              </div>

              {/* Comments */}
              <div className="space-y-2">
                {post.comments?.map((c, i) => (
                  <div
                    key={i}
                    className="bg-gray-800 p-2 rounded-lg flex gap-2 items-start text-gray-200 text-sm"
                  >
                    <span className="font-semibold text-purple-400">
                      {c.user?.username || "User"}
                    </span>
                    <span>{c.text}</span>
                  </div>
                ))}
              </div>

              {/* Add comment */}
              <div className="mt-4 flex gap-2">
                <input
                  type="text"
                  value={commentText[post._id] || ""}
                  onChange={(e) =>
                    setCommentText((prev) => ({
                      ...prev,
                      [post._id]: e.target.value,
                    }))
                  }
                  placeholder="Add a comment..."
                  className="flex-1 px-3 py-2 rounded-full bg-gray-800 text-gray-200 text-sm outline-none border border-gray-700 focus:border-purple-500 transition"
                />
                <button
                  onClick={() => handleComment(post._id)}
                  className="px-4 py-2 rounded-full bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold transition-colors"
                >
                  Post
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
