import React from "react";
import Hero from "../components/Hero";
import BestSeller from "../components/BestSeller";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import CouponBanner from "../components/CouponBanner";
// import Navbar from "../components/Navbar";
// import Navbar from "../components/Navbar";

function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-amber-50">
      
    
      <div className="">


            <Navbar />
        
        <Hero />
<CouponBanner />
        
        <BestSeller />

      
        <Footer />

      </div>
    </div>
  );
}

export default Home;
