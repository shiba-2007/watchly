import React, { useEffect, useState } from "react";
import { FaHeart } from "react-icons/fa";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Products() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("all");

  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { user } = useAuth();          
  const navigate = useNavigate();    

  useEffect(() => {
    let url = "http://localhost:3001/products";
    if (category !== "all") url += `?category=${category}`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, [category]);

  const isWishlisted = (id) =>
    wishlist.some((item) => item._id === id);

  

  return (

    <>
    <Navbar/>
    <section className="bg-gray-900 min-h-screen pt-24 pb-12 px-4 sm:px-6 text-white">

      
      <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 mb-10">
        {["all", "men", "women"].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-8 sm:px-14 py-3 rounded-full font-bold text-sm sm:text-lg transition ${
              category === cat
                ? "bg-sky-500"
                : "bg-white/10 hover:bg-sky-500"
            }`}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

    
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="relative bg-white text-black rounded-2xl shadow-lg transition hover:scale-105 flex flex-col"
          >
            
            <button
              onClick={() => {
                if (!user) {
                  navigate("/login");
                  return;
                }
                toggleWishlist(product);
              }}
              className="absolute top-3 right-3"
            >
              <FaHeart
                className={`text-lg ${
                  isWishlisted(product.id)
                    ? "text-red-500"
                    : "text-gray-300 hover:text-red-400"
                }`}
              />
            </button>

            <img
              src={product.image}
              alt={product.title}
              className="h-40 sm:h-44 w-full object-contain bg-gray-100 p-3"
            />

            <div className="p-4 flex flex-col flex-grow">
              <h3 className="font-semibold text-sm line-clamp-2">
                {product.title}
              </h3>

              <p className="font-bold mt-2">₹{product.price}</p>
              

              <button
              onClick={() => {
                if (!user) {
                  navigate("/login");
                  return;
                }
                
                addToCart(product);
                navigate("/cart"); 
              }}
              className="mt-auto w-full bg-black text-white py-2 rounded-lg hover:bg-sky-500 transition">
                Add to Cart
                </button>

            </div>
          </div>
        ))}
      </div>
    </section>
    </>
  );
}

export default Products;
