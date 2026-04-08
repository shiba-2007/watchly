import React from "react";
import bgimage from "../assets/img.png";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <section
      className="relative min-h-screen w-full bg-cover bg-center "
      style={{ backgroundImage: `url(${bgimage})` }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center text-white h-full px-4 pt-58">
        
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-2">
          Experience the ultimate
        </h1>

        <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4">
          Sound quality
        </h1>

        <p className="text-gray-200 text-sm sm:text-base md:text-lg max-w-xl mb-6">
          Premium watches made with high-quality materials, perfect for formal
          and professional wear.
        </p>

        <button
          onClick={() => navigate("/products")}
          className="bg-blue-950 font-bold px-6 sm:px-8 py-3 rounded-lg hover:bg-sky-600 transition"
        >
          Shop Collection
        </button>
      </div>
    </section>
  );
}

export default Hero;
