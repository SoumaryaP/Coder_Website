import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login as authLogin } from "../store/authSlice";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch("http://localhost:8000/api/user/login", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Invalid credentials");
      }

      dispatch(
        authLogin({
          user: {  _id: data.data.user._id,username: data.data.user.username, email: data.data.user.email },
          token: data.accessToken,
        })
      );

      navigate("/");
    } catch (err) {
      setError(err.message || "Network error. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-5 relative overflow-hidden">
      {/* Floating Glow Background */}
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
          <p className="text-gray-400 mt-2">
            Connect with coders, share ideas 🚀
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email */}
          <div className="relative">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setFocusedField("email")}
              onBlur={() => setFocusedField("")}
              className="w-full px-4 py-3 text-base border-b-2 border-gray-600 rounded-lg bg-transparent text-white outline-none transition-all duration-300 ease-in-out focus:border-purple-400 peer placeholder-transparent"
              placeholder=" "
              required
            />
            <label
              className={`absolute left-4 px-1 text-gray-500 transition-all duration-300 ease-in-out pointer-events-none
              ${email || focusedField === "email"
                  ? "-top-2 left-3 text-xs text-purple-400 font-medium"
                  : "top-1/2 -translate-y-1/2 text-base"
                }`}
            >
              Email Address
            </label>
          </div>

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setFocusedField("password")}
              onBlur={() => setFocusedField("")}
              className="w-full px-4 py-3 pr-12 text-base border-b-2 border-gray-600 rounded-lg bg-transparent text-white outline-none transition-all duration-300 ease-in-out focus:border-purple-400 peer placeholder-transparent"
              placeholder=" "
              required
            />
            <label
              className={`absolute left-4 px-1 text-gray-500 transition-all duration-300 ease-in-out pointer-events-none
              ${password || focusedField === "password"
                  ? "-top-2 left-3 text-xs text-purple-400 font-medium"
                  : "top-1/2 -translate-y-1/2 text-base"
                }`}
            >
              Password
            </label>
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-400 transition-colors duration-300 text-sm px-1 py-1 rounded"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {/* Error */}
          {error && (
            <div className="text-red-500 text-sm text-center">{error}</div>
          )}

          {/* Forgot Password */}
          <div className="text-right">
            <a
              href="#"
              className="text-gray-400 hover:text-purple-400 text-sm transition-colors duration-300 hover:underline"
            >
              Forgot Password?
            </a>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-purple-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 ease-in-out"
          >
            Sign In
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

          {/* Signup */}
          <div className="text-center text-gray-400 text-sm">
            Don&apos;t have an account?{" "}
            <Link
              to="/signup"
              className="text-purple-400 hover:text-pink-400 font-semibold transition-colors duration-300"
            >
              Sign up
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
