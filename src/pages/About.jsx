import React from "react";
import Navbar from "../components/Navbar";

function About() {
  return (
    <div className="">
      <Navbar/>
    <div className="min-h-screen bg-slate-900 text-white pt-20 md:pt-24 px-4 sm:px-6 md:px-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">
        
        {/* Left Content */}
        <div className="space-y-6 text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-sky-400">
            About <span className="text-white">Watchly</span>
          </h1>

          <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
            At <span className="text-sky-400 font-semibold">Watchly</span>, we
            believe a watch is more than just a timepiece — it's a statement of
            style, confidence, and personality. Our mission is to deliver
            premium-quality watches that blend elegance, durability, and
            affordability.
          </p>

          <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
            From classic leather designs to modern smart collections, every
            Watchly product is carefully curated to meet the lifestyle needs of
            todays trendsetters. We focus on craftsmanship, comfort, and
            customer satisfaction above all else.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
            <div className="bg-slate-800 p-4 rounded-2xl shadow-md w-32 text-center">
              <h2 className="text-xl sm:text-2xl font-bold text-sky-400">10k+</h2>
              <p className="text-gray-400 text-xs sm:text-sm">Happy Customers</p>
            </div>
            <div className="bg-slate-800 p-4 rounded-2xl shadow-md w-32 text-center">
              <h2 className="text-xl sm:text-2xl font-bold text-sky-400">500+</h2>
              <p className="text-gray-400 text-xs sm:text-sm">Premium Designs</p>
            </div>
            <div className="bg-slate-800 p-4 rounded-2xl shadow-md w-32 text-center">
              <h2 className="text-xl sm:text-2xl font-bold text-sky-400">24/7</h2>
              <p className="text-gray-400 text-xs sm:text-sm">Support</p>
            </div>
          </div>
        </div>

        {/* Right Card */}
        <div className="bg-gradient-to-br from-sky-500 to-indigo-600 rounded-3xl p-1 shadow-lg">
          <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-center">
            <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-sky-400">
              Why Choose Watchly?
            </h3>
            <ul className="space-y-3 text-gray-300 text-sm sm:text-base">
              <li>✔ Premium quality materials</li>
              <li>✔ Trendy & timeless designs</li>
              <li>✔ Fast & secure delivery</li>
              <li>✔ Easy returns & refunds</li>
              <li>✔ Trusted by thousands</li>
            </ul>
          </div>
        </div>

      </div>
    </div>
    </div>
  );
}

export default About;

