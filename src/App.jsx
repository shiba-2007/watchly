import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Products from "./pages/Products";
import Wishlist from "./pages/Wishlist";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Order from "./pages/Order"



// import AdminRoute from "./Admin/Components/AdminRoute";
import Dashboard from "./Admin/Pages/Dashboard";
// import UserManagement from "./Admin/Pages/UserManagement";
import OrderManagement from "./Admin/Pages/OrderManagement";
import ProductManagement from "./Admin/Pages/ProductsManagement";
import UserManagement from "./Admin/Pages/UserManagement";
import CouponBanner from "./components/CouponBanner";




function App() {
  return (
    <Routes>
      {/* Normal Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/products" element={<Products/>}/>
      <Route path="/wishlist" element={<Wishlist/>}/>
      <Route path="/cart" element={<Cart/>}/>
      <Route path="/checkout" element={<Checkout/>}/>
      <Route path="/order" element={<Order/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/couponbanner" element={<CouponBanner/>}/>

      {/* Admin Routes */}<Route path="/admin" element={<Navigate to="/admin/dashboard" />} />
<Route path="/admin/dashboard" element={<Dashboard />} />
<Route path="/admin/usermanagement" element={<UserManagement />} />
<Route path="/admin/ordermanagement" element={<OrderManagement />} />
<Route path="/admin/productsmanagement" element={<ProductManagement />} />

    </Routes>
  );
}

export default App;

