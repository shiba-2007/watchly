import React, { useState } from "react";
import {
  FaHeart,
  FaShippingFast,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { wishlist, clearWishlist } = useWishlist();   
  const { cartCount, clearCart } = useCart();  
  

       
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const protect = (path) => {
    if (!user) {
      navigate("/login", { state: { from: path } });
    } else {
      navigate(path);
    }
  };

  const handleLogout = () => {
    logout();
    clearCart();
    clearWishlist();
    setOpen(false);
    navigate("/");     
  };

  return (
    <nav className="bg-slate-800  fixed top-0  left-0 w-full z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3">

        {/* Logo */}
        <Link to="/" className="text-3xl font-bold text-blue-400">
          Watchly
        </Link>

        {/*  DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-5 text-white">
          {["/", "/about", "/contact", "/products"].map((path, i) => (
            <Link
              key={i}
              to={path}
              className="py-1 px-3 text-lg hover:text-sky-300 rounded-2xl hover:bg-slate-700 transition"
            >
              {path === "/" ? "Home" : path.replace("/", "")}
            </Link>
          ))}

          {/*  Cart */}
          <button onClick={() => protect("/cart")} className="relative p-2 hover:text-sky-300">
            
            
<FaCartShopping size={22} />
           

            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
            </button>
          


          {/*  Wishlist */}
          <button onClick={() => protect("/wishlist")} className="relative p-2 hover:text-sky-300">
            <FaHeart size={22} />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {wishlist.length}
              </span>
            )}
          </button>

          {/*  Orders */}
          <button onClick={() => protect("/order")} className="p-2 hover:text-sky-300">
            <FaShippingFast size={22} />
          </button>

          {/* LOGIN / LOGOUT */}
          {user ? (
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 transition"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/register"
              className="px-4 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 transition"
            >
             Register/ Login
            </Link>
          )}
        </div>

        {/*  MOBILE ICONS  */}
        <div className="flex items-center gap-4 md:hidden text-white">
 <button
  onClick={() => protect("/cart")}
  className="relative"
>
  <FaCartShopping size={22} />

  {cartCount > 0 && (
    <span className="absolute -top-1 -right-1 bg-red-500 text-xs w-5 h-5 flex items-center justify-center rounded-full">
      {cartCount}
    </span>
  )}
</button>


          <button onClick={() => protect("/wishlist")} className="relative">
            <FaHeart size={22} />

            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {wishlist.length}
              </span>
            )}
          </button>

          <button onClick={() => protect("/order")}>
            <FaShippingFast size={22} />
          </button>

          <button onClick={() => setOpen(!open)}>
            {open ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}

      {open && (
        <ul className="md:hidden bg-slate-900 px-6 py-4 space-y-4 text-white">
          <li><Link onClick={() => setOpen(false)} to="/">Home</Link></li>

          <li><Link onClick={() => setOpen(false)} to="/about">About</Link></li>

          <li><Link onClick={() => setOpen(false)} to="/contact">Contact</Link></li>

          <li><Link onClick={() => setOpen(false)} to="/products">Products</Link></li>

          <li><button onClick={() => protect("/cart")}>Cart</button></li>

          <li><button onClick={() => protect("/wishlist")}>Wishlist</button></li>

          <li><button onClick={() => protect("/order")}>Orders</button></li>


          {user ? (
            <li>
              <button onClick={handleLogout} className="text-red-400">
                Logout
              </button>
            </li>
          ) : (
            <li>
              <Link onClick={() => setOpen(false)} to="/login">
                Register/Login
              </Link>
            </li>
          )}
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
