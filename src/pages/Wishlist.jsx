import { useWishlist } from "../context/WishlistContext";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";

function Wishlist() {
  const { wishlist } = useWishlist();
  const navigate = useNavigate();

  if (!wishlist || wishlist.length === 0) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex flex-col justify-center items-center bg-gray-900 text-white">
          <p className="text-xl">Wishlist is empty</p>
          <button
            onClick={() => navigate("/products")}
            className="mt-4 bg-sky-500 px-6 py-2 rounded-lg"
          >
            Shop Now
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-900 pt-24 px-6">
        <h1 className="text-2xl text-white font-bold mb-6 text-center">
          My Wishlist
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlist.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>
    </>
  );
}

export default Wishlist;
