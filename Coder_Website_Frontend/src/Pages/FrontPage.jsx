import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function FrontPage() {
  const navigate = useNavigate();

  useEffect(() => {
    // Floating violet particles animation
    const canvas = document.getElementById("bgCanvas");
    const ctx = canvas.getContext("2d");
    let particlesArray;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#9b5de5", "#7b2cbf", "#c77dff"];

    class Particle {
      constructor(x, y, size, color, speedX, speedY) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.color = color;
        this.speedX = speedX;
        this.speedY = speedY;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    }

    function init() {
      particlesArray = [];
      for (let i = 0; i < 40; i++) {
        let size = Math.random() * 4 + 2;
        let x = Math.random() * canvas.width;
        let y = Math.random() * canvas.height;
        let color = colors[Math.floor(Math.random() * colors.length)];
        let speedX = (Math.random() - 0.5) * 0.7;
        let speedY = (Math.random() - 0.5) * 0.7;
        particlesArray.push(new Particle(x, y, size, color, speedX, speedY));
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particlesArray.forEach((p) => {
        p.update();
        p.draw();
      });
      requestAnimationFrame(animate);
    }

    init();
    animate();

    window.addEventListener("resize", () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    });
  }, []);

  return (
    <div className="relative w-full h-screen bg-black text-white overflow-hidden">
      {/* Floating violet particles */}
      <canvas
        id="bgCanvas"
        className="absolute top-0 left-0 w-full h-full"
      ></canvas>

      {/* Navbar */}
      <nav className="flex items-center justify-between px-10 py-6 relative z-10">
        {/* Left: Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-purple-600 flex items-center justify-center rounded-lg font-bold text-lg">
            CM
          </div>
          <h1 className="text-2xl font-bold text-purple-500">CodeMitra</h1>
        </div>

        {/* Center: Nav Links */}
        <div className="flex items-center gap-10 text-gray-300 absolute left-1/2 transform -translate-x-1/2">
          <a href="#features" className="hover:text-purple-400 relative group">
            Features
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-500 transition-all group-hover:w-full"></span>
          </a>
          <a href="#discover" className="hover:text-purple-400 relative group">
            Discover
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-500 transition-all group-hover:w-full"></span>
          </a>
          <a href="#community" className="hover:text-purple-400 relative group">
            Community
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-500 transition-all group-hover:w-full"></span>
          </a>
        </div>

        {/* Right: Auth */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => navigate("/login")}
            className="text-sm hover:text-purple-400"
          >
            Sign In
          </button>
          <button
            onClick={() => navigate("/login")}
            className="bg-purple-600 hover:bg-purple-700 px-5 py-2 rounded-lg text-sm font-semibold"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center h-[80vh] text-center px-6">
        <h2 className="text-5xl md:text-7xl font-extrabold mb-6">
          Connect, <span className="text-purple-400">Share</span>,{" "}
          <span className="text-purple-500">Discover</span>
        </h2>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-10">
          Join <span className="text-purple-400">CodeMitra</span> – the social
          platform where meaningful connections happen. Share your coding
          journey, discover new communities, and connect with people who matter.
        </p>
        <div className="flex gap-6">
          <button
            onClick={() => navigate("/login")}
            className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg text-lg font-semibold"
          >
            Join CodeMitra →
          </button>
          <button className="bg-gray-800 hover:bg-gray-700 px-6 py-3 rounded-lg text-lg font-semibold">
            Explore Communities
          </button>
        </div>
      </section>
    </div>
  );
}
