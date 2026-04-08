import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 text-center md:text-left">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-sky-400 mb-3">Watchly</h2>
          <p className="text-sm sm:text-base">
            Premium watches for every style. Discover timeless elegance and elevate your moments.
          </p>

          <div className="flex justify-center md:justify-start gap-4 mt-4 text-xl">
            <FaFacebookF className="hover:text-sky-400 cursor-pointer transition" />
            <FaInstagram className="hover:text-sky-400 cursor-pointer transition" />
            <FaTwitter className="hover:text-sky-400 cursor-pointer transition" />
            <FaYoutube className="hover:text-sky-400 cursor-pointer transition" />
          </div>
        </div>

        {/* Links */}
       <div>
  <h3 className="text-lg font-semibold mb-3 text-white">
    Quick Links
  </h3>

  <ul className="space-y-2 text-sm sm:text-base">

    <li>
      <Link 
        to="/" 
        className="hover:text-sky-400 transition"
      >
        Home
      </Link>
    </li>

    <li>
      <Link 
        to="/products" 
        className="hover:text-sky-400 transition"
      >
        Products
      </Link>
    </li>

    <li>
      <Link 
        to="/about" 
        className="hover:text-sky-400 transition"
      >
        About
      </Link>
    </li>

    <li>
      <Link 
        to="/contact" 
        className="hover:text-sky-400 transition"
      >
        Contact
      </Link>
    </li>

  </ul>
</div>

        {/* Newsletter */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-white">
            Subscribe
          </h3>
          <p className="mb-4 text-sm sm:text-base">
            Get special offers and updates
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-0">
            <input
              type="email"
              placeholder="Email address"
              className="w-full px-4 py-3 sm:py-2 rounded-lg sm:rounded-l-lg sm:rounded-r-none text-black outline-none"
            />
            <button className="bg-sky-500 px-6 py-3 sm:py-2 rounded-lg sm:rounded-r-lg sm:rounded-l-none text-white font-semibold hover:bg-sky-600 transition">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 text-center py-4 text-xs sm:text-sm">
        © {new Date().getFullYear()} Watchly. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
