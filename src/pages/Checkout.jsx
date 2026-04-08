import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrderContext";
import { useAuth } from "../context/AuthContext"; // 👈 make sure you have this
import { useState } from "react";

function Checkout() {
  const { cart, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const { user } = useAuth(); // 👈 logged in user
  const navigate = useNavigate();

  const [address, setAddress] = useState("");

  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  // ✅ Hardcoded Coupons
  const coupons = [
    {
      code: "SAVE10",
      discountType: "percentage",
      discountValue: 10,
      minAmount: 500,
      expiryDate: "2026-03-30",
      isActive: true,
    },
    {
      code: "FLAT100",
      discountType: "flat",
      discountValue: 100,
      minAmount: 1000,
      expiryDate: "2026-02-28",
      isActive: true,
    },
  ];

  // ✅ Calculate Total
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // ✅ Apply Coupon
  const applyCoupon = () => {
    if (!couponCode.trim()) {
      setCouponMessage("Please enter coupon code");
      return;
    }

    const foundCoupon = coupons.find(
      (c) => c.code.toLowerCase() === couponCode.toLowerCase()
    );

    if (!foundCoupon || !foundCoupon.isActive) {
      setCouponMessage("Invalid or inactive coupon");
      setDiscount(0);
      return;
    }

    // ✅ Expiry Check
    const today = new Date();
    const expiry = new Date(foundCoupon.expiryDate);

    if (today > expiry) {
      setCouponMessage("Coupon expired");
      setDiscount(0);
      return;
    }

    // ✅ Minimum Amount Check
    if (total < foundCoupon.minAmount) {
      setCouponMessage(
        `Minimum order ₹${foundCoupon.minAmount} required`
      );
      setDiscount(0);
      return;
    }

    // ✅ One-Time Per User Check
    const usedCoupons =
      JSON.parse(localStorage.getItem("usedCoupons")) || {};

    const userUsedCoupons = usedCoupons[user?.email] || [];

    if (userUsedCoupons.includes(foundCoupon.code)) {
      setCouponMessage("Coupon already used");
      setDiscount(0);
      return;
    }

    let calculatedDiscount = 0;

    if (foundCoupon.discountType === "percentage") {
      calculatedDiscount =
        (total * foundCoupon.discountValue) / 100;
    } else {
      calculatedDiscount = foundCoupon.discountValue;
    }

    setDiscount(calculatedDiscount);
    setAppliedCoupon(foundCoupon.code);
    setCouponMessage("Coupon applied successfully!");
  };

  // ✅ Remove Coupon
  const removeCoupon = () => {
    setCouponCode("");
    setDiscount(0);
    setAppliedCoupon(null);
    setCouponMessage("Coupon removed");
  };

  // ✅ Place Order
  const handlePlaceOrder = () => {
  if (!address.trim()) {
    alert("Please enter delivery address");
    return;
  }

  const finalAmount = total - discount;

  // Save coupon usage per user
  if (appliedCoupon) {
    const usedCoupons =
      JSON.parse(localStorage.getItem("usedCoupons")) || {};

    const userUsedCoupons = usedCoupons[user?.email] || [];

    usedCoupons[user?.email] = [
      ...userUsedCoupons,
      appliedCoupon,
    ];

    localStorage.setItem(
      "usedCoupons",
      JSON.stringify(usedCoupons)
    );
  }

  // ✅ FIXED CALL
  placeOrder(
    cart,
    total,
    discount,
    finalAmount,
    appliedCoupon
  );

  clearCart();
  navigate("/order");
};


  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-900 pt-28 flex justify-center items-center text-white">
        Your cart is empty
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-gray-900 pt-28 px-4 text-white">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Checkout
      </h1>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">

        {/* Address Section */}
        <div className="bg-white text-black p-6 rounded-xl shadow">
          <h2 className="font-semibold mb-3">Delivery Address</h2>
          <textarea
            rows="5"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full border p-2 rounded"
            placeholder="Enter full address..."
          />
        </div>

        {/* Order Summary */}
        <div className="bg-white text-black p-6 rounded-xl shadow">
          <h2 className="font-semibold mb-3">Order Summary</h2>

          {cart.map((item) => (
            <div key={item.id} className="flex justify-between mb-2">
              <p>{item.title} × {item.quantity}</p>
              <p>₹{item.price * item.quantity}</p>
            </div>
          ))}

          <hr className="my-3" />

          {/* Coupon Section */}
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              placeholder="Enter Coupon Code"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              className="border p-2 rounded w-full"
              disabled={appliedCoupon}
            />

            {!appliedCoupon ? (
              <button
                onClick={applyCoupon}
                className="bg-yellow-500 px-4 rounded font-semibold"
              >
                Apply
              </button>
            ) : (
              <button
                onClick={removeCoupon}
                className="bg-red-500 px-4 rounded text-white font-semibold"
              >
                Remove
              </button>
            )}
          </div>

          <p className="text-sm text-red-600 mb-2">
            {couponMessage}
          </p>

          <hr className="my-3" />

          <p>Subtotal: ₹{total}</p>
          <p>Discount: ₹{discount}</p>

          <p className="font-bold text-lg">
            Final Total: ₹{total - discount}
          </p>

          <button
            onClick={handlePlaceOrder}
            className="mt-4 w-full bg-green-500 py-2 rounded text-black font-semibold hover:bg-green-400"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}

export default Checkout;