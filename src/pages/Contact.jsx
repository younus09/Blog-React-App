import React from "react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-white text-black flex items-center justify-center px-6 py-16">
      <div className="max-w-3xl w-full text-center">
        {/* Heading */}
        <h1 className="text-4xl font-bold mb-6 tracking-tight">Contact Us</h1>
        <p className="text-lg text-gray-700 mb-10">
          Have questions or want to get in touch? Fill out the form below and we’ll get back to you soon.
        </p>

        {/* Contact Form */}
        <form onSubmit={() => {}} className="space-y-6 text-left">
          <div>
            <label className="block text-sm font-medium mb-2">Name</label>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Message</label>
            <textarea
              rows="5"
              placeholder="Write your message..."
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
