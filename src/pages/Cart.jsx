import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();

  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0)
    return (
      <p className="text-center mt-20 text-black">
        Cart is empty.{" "}
        <span
          onClick={() => navigate("/products")}
          className="text-amber-600 underline cursor-pointer"
        >
          shop now
        </span>
      </p>
    );

  return (
    <>
   <div className="min-h-screen bg-gray-900 pt-24 px-4 sm:px-10 lg:px-24 text-white">
  <h1 className="text-xl sm:text-2xl font-bold mb-6 text-center sm:text-left">
    Your Cart
  </h1>

  <button
  onClick={clearCart}
  className="bg-yellow-500 text-black px-4 py-2 rounded mb-4"
>
  Clear Cart
</button>



  {cart.map((item) => (
    <div
      key={item.id}
      className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-10 mb-6 bg-white text-black p-4 sm:p-6 rounded-xl"
    >
      <div className="flex gap-4 items-center w-full sm:w-auto">
        <img
          src={item.image}
          className="w-14 h-14 sm:w-16 sm:h-16 object-contain"
        />
        <div>
          <h3 className="font-semibold text-sm sm:text-base">
            {item.title}
          </h3>
          <p className="text-sm">
            ₹{item.price} × {item.quantity}
          </p>
        </div>
      </div>

      <button
        onClick={() => removeFromCart(item.id)}
        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 w-full sm:w-auto"
      >
        Remove
      </button>
    </div>
  ))}

  <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6">
    <h2 className="text-lg sm:text-xl font-bold">
      Total: ₹{total}
    </h2>

    <Link to="/checkout" className="w-full sm:w-auto">
      <button className="w-full sm:w-auto bg-green-500 px-6 py-3 rounded text-black font-semibold">
        Proceed to Checkout
      </button>
    </Link>
  </div>
</div>
</>
  );
}

export default Cart;
