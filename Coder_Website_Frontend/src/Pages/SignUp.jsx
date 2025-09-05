import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

export default function SignUp() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const signup = async (data) => {
    setError("");

    try {
      const response = await fetch("http://localhost:8000/api/user/register", {
        method: "POST",
        credentials: "include", // keep cookies
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("Server did not return JSON");
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to create account");
      }

      // ✅ Success → redirect to feed
      navigate("/feed");
    } catch (err) {
      setError(err.message || "Network error, try again.");
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-5 relative overflow-hidden">
      {/* Floating Violet Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      </div>

      {/* Card */}
      <div className="relative bg-gray-900 bg-opacity-80 backdrop-blur-xl border border-gray-800 rounded-3xl p-10 shadow-2xl w-full max-w-md z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            CodeMitra
          </h1>
          <p className="text-gray-400 mt-2">Join the coder community 🚀</p>
        </div>

        <form onSubmit={handleSubmit(signup)} className="space-y-6">
          {/* Username */}
          <div className="relative">
            <input
              type="text"
              {...register("username", { required: "Username is required" })}
              className="w-full px-4 py-3 text-base border-b-2 border-gray-600 rounded-lg bg-transparent text-white outline-none transition-all duration-300 ease-in-out focus:border-purple-400 peer placeholder-transparent"
              placeholder=" "
            />
            <label className="absolute left-4 px-1 text-gray-500 transition-all duration-300 ease-in-out pointer-events-none top-1/2 -translate-y-1/2 text-base peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:-top-2 peer-focus:left-3 peer-focus:text-xs peer-focus:text-purple-400 peer-focus:font-medium">
              Username
            </label>
            {errors.username && (
              <p className="text-red-500 text-xs mt-1">
                {errors.username.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="relative">
            <input
              type="email"
              {...register("email", { required: "Email is required" })}
              className="w-full px-4 py-3 text-base border-b-2 border-gray-600 rounded-lg bg-transparent text-white outline-none transition-all duration-300 ease-in-out focus:border-purple-400 peer placeholder-transparent"
              placeholder=" "
            />
            <label className="absolute left-4 px-1 text-gray-500 transition-all duration-300 ease-in-out pointer-events-none top-1/2 -translate-y-1/2 text-base peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:-top-2 peer-focus:left-3 peer-focus:text-xs peer-focus:text-purple-400 peer-focus:font-medium">
              Email Address
            </label>
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="relative">
            <input
              type="password"
              {...register("password", { required: "Password is required" })}
              className="w-full px-4 py-3 text-base border-b-2 border-gray-600 rounded-lg bg-transparent text-white outline-none transition-all duration-300 ease-in-out focus:border-purple-400 peer placeholder-transparent"
              placeholder=" "
            />
            <label className="absolute left-4 px-1 text-gray-500 transition-all duration-300 ease-in-out pointer-events-none top-1/2 -translate-y-1/2 text-base peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:-top-2 peer-focus:left-3 peer-focus:text-xs peer-focus:text-purple-400 peer-focus:font-medium">
              Password
            </label>
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Error */}
          {error && (
            <div className="text-red-500 text-sm text-center">{error}</div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-purple-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 ease-in-out"
          >
            Sign Up
          </button>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-700"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-5 bg-gray-900 text-gray-400">or</span>
            </div>
          </div>

          {/* Login Link */}
          <div className="text-center text-gray-400 text-sm">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-purple-400 hover:text-pink-400 font-semibold transition-colors duration-300"
            >
              Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
