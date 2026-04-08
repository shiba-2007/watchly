import { useState } from "react";

function CouponBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-gradient-to-r from-white-400 to-gray-500 text-black px-4 py-2 flex justify-center items-center">
      <p className="font-semibold text-sm md:text-base">
      <span className="font-bold">  Limited Offer! Use code 🎉</span>  <span className="font-bold">SAVE10</span> 
        & get 10% OFF on orders above ₹500  || <span className="font-bold">FLAT100</span> 
        & get 10% OFF on orders above ₹1000
      </p>

     
    </div>
  );
}

export default CouponBanner;