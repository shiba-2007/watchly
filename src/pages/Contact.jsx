import React from "react";
import Navbar from "../components/Navbar";

function Contact() {
  return (
    <div className="">
      <Navbar/>

    
    <div className="min-h-screen bg-slate-900 text-white pt-24 px-6 md:px-20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Info */}
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold text-sky-400">
            Contact <span className="text-white">Us</span>
          </h1>

          <p className="text-gray-300 leading-relaxed">
            Have a question, feedback, or need support? We'd love to hear from
            you. Our team is always ready to help you find the perfect watch.
          </p>

          <div className="space-y-4 text-gray-300">
            <p> Location: kottakal, India</p>
            <p> Phone: +91 98765 43210</p>
            <p> Email: support@watchly.com</p>
          </div>

          <div className="flex gap-4 pt-4">
          
            <button className="px-6 py-2 border border-sky-500 text-sky-400 hover:bg-sky-500 hover:text-white rounded-xl font-medium transition">
              Help Center
            </button>
          </div>
        </div>

        {/* Right Form */}
        <div className="bg-slate-800 rounded-3xl shadow-lg p-8">
          <h2 className="text-2xl font-semibold mb-6 text-sky-400">
            Send Us a Message
          </h2>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 bg-slate-900 rounded-xl border border-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-3 bg-slate-900 rounded-xl border border-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full px-4 py-3 bg-slate-900 rounded-xl border border-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500"
            ></textarea>

            <button
              type="submit"
              className="w-full py-3 bg-sky-500 hover:bg-sky-600 rounded-xl font-semibold transition"
            >
              Send Message
            </button>
          </form>
        </div>

      </div>
    </div>
    </div>
  );
}

export default Contact;
