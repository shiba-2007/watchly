import { Heart } from "lucide-react";
import { useWishlist } from "../context/WishlistContext";

const ProductCard = ({ product }) => {
  const { wishlist, toggleWishlist } = useWishlist();

  const isWishlisted = wishlist.some(
    (item) => item.id === product.id
  );

  return (
    <div className="relative bg-gradient-to-br from-pink-50
                    text-white rounded-2xl shadow-xl p-4 ">
      <img
        src={product.image}
        alt={product.title}
        className=" bg-amber-50 w-full h-36 object-contain p-3 transition-transform duration-100 hover:scale-100"
      />

      <button
        onClick={() => toggleWishlist(product)}
        className="absolute top-3 right-3"
      >
        <Heart
          className={`w-6 h-6 ${
            isWishlisted ? "fill-red-500 text-red-500" : "text-white"
          }`}
        />
      </button>

      <h3 className="mt-4 font-semibold line-clamp-2">{product.title}</h3>

      <p className="text-black font-bold">₹{product.price}</p>
    </div>
  );
};

export default ProductCard;


