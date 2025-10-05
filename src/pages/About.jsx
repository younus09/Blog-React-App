import React from "react";

export default function About() {
  return (
    <div className="min-h-screen bg-white text-black flex items-center justify-center px-6 py-16">
      <div className="max-w-4xl text-center">
        {/* Heading */}
        <h1 className="text-4xl font-bold mb-6 tracking-tight">
          About Us
        </h1>

        {/* Subtext */}
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          Welcome to our blog! We are a group of writers and developers passionate 
          about sharing knowledge, ideas, and experiences with the world.  
          Our mission is to provide simple, valuable, and inspiring content that 
          empowers readers to learn and grow every day.
        </p>

        {/* Highlight Section */}
        <div className="grid sm:grid-cols-2 gap-8 mt-10">
          <div className="p-6 border rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-2xl font-semibold mb-3">Our Vision</h2>
            <p className="text-gray-700">
              To create a community-driven platform where creativity, learning, 
              and collaboration thrive.
            </p>
          </div>
          <div className="p-6 border rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-2xl font-semibold mb-3">Our Values</h2>
            <p className="text-gray-700">
              Simplicity, transparency, and a passion for sharing knowledge 
              are at the heart of everything we do.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
