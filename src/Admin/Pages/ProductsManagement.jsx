

import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaBoxOpen,
  FaProductHunt,
  FaSignOutAlt,
  FaEdit,
  FaTrash,
  FaPlus,
} from "react-icons/fa";

function ProductManagement() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [currentProductId, setCurrentProductId] = useState(null);

  // ✅ FIXED: using title everywhere
  const [formData, setFormData] = useState({
    image: "",
    title: "",
    category: "",
    price: "",
    stock: "",
  });

  const linkStyle = ({ isActive }) =>
    `flex items-center gap-3 px-6 py-3 rounded-md font-medium ${
      isActive
        ? "bg-amber-500 text-white"
        : "text-gray-300 hover:bg-amber-500 hover:text-white"
    }`;

  const handleLogout = () => {
    navigate("/", { replace: true });
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:3001/products");
      const data = await res.json();
      setProducts(data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    await fetch(`http://localhost:3001/products/${id}`, {
      method: "DELETE",
    });

    fetchProducts();
  };

  const openAddModal = () => {
    setIsEdit(false);
    setFormData({
      image: "",
      title: "",
      category: "",
      price: "",
      stock: "",
    });
    setShowModal(true);
  };

  const openEditModal = (product) => {
    setIsEdit(true);
    setCurrentProductId(product.id);
    setFormData(product);
    setShowModal(true);
  };

  // ✅ FIXED handleChange
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const formattedData = {
    ...formData,
    price: Number(formData.price),
    stock: Number(formData.stock),
  };

  if (isEdit) {
    await fetch(
      `http://localhost:3001/products/${currentProductId}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formattedData),
      }
    );
  } else {
  // ✅ Get all products
  const res = await fetch("http://localhost:3001/products");
  const allProducts = await res.json();

  const newTitle = formData.title.trim().toLowerCase();

  const alreadyExists = allProducts.some((product) => {
    return (
      product.title &&
      product.title.trim().toLowerCase() === newTitle
    );
  });

  if (alreadyExists) {
    alert("Product already exists!");
    return; // 🚨 STOP HERE
  }

  // ✅ Add only if not duplicate
  await fetch("http://localhost:3001/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formattedData),
  });
}

  setShowModal(false);
  fetchProducts();
};

  if (loading) return <h2 className="p-6">Loading...</h2>;

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="bg-gray-900 text-white w-60">
        <div className="p-5 text-xl font-bold">Admin</div>

        <nav className="flex-1 mt-6">
          <ul className="space-y-2">
            <li>
              <NavLink to="/admin/dashboard" className={linkStyle}>
                <FaHome /> Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/usermanagement" className={linkStyle}>
                <FaUsers /> Users
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/ordermanagement" className={linkStyle}>
                <FaBoxOpen /> Orders
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/productsmanagement" className={linkStyle}>
                <FaProductHunt /> Products
              </NavLink>
            </li>
            <li>
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-6 py-3 hover:bg-red-500 rounded-md w-full"
              >
                <FaSignOutAlt /> Logout
              </button>
            </li>
          </ul>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Product Management</h1>
          <button
            onClick={openAddModal}
            className="bg-green-500 text-white px-4 py-2 rounded flex items-center gap-2"
          >
            <FaPlus /> Add Product
          </button>
        </div>

        <div className="bg-white p-6 rounded-lg shadow overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-200 text-left">
                <th className="p-3">Image</th>
                <th className="p-3">Name</th>
                <th className="p-3">Category</th>
                <th className="p-3">Price</th>
                <th className="p-3">Stock</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b">
                  <td className="p-3">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-14 h-14 object-cover rounded"
                    />
                  </td>
                  <td className="p-3">{product.title}</td>
                  <td className="p-3">{product.category}</td>
                  <td className="p-3">₹{product.price}</td>
                  <td className="p-3">{product.stock}</td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded text-white ${
                        product.stock > 0
                          ? "bg-green-500"
                          : "bg-red-500"
                      }`}
                    >
                      {product.stock > 0 ? "Active" : "OutofStock"}
                    </span>
                  </td>
                  <td className="p-3 flex gap-3">
                    <button
                      onClick={() => openEditModal(product)}
                      className="text-blue-500"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="text-red-500"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg w-96">
            <h2 className="text-xl font-bold mb-4">
              {isEdit ? "Edit Product" : "Add Product"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                name="image"
                placeholder="Image URL"
                value={formData.image}
                onChange={handleChange}
                className="w-full border p-2 rounded"
                required
              />

              <input
                type="text"
                name="title"
                placeholder="Product Name"
                value={formData.title}
                onChange={handleChange}
                className="w-full border p-2 rounded"
                required
              />

              <input
                type="text"
                name="category"
                placeholder="Category"
                value={formData.category}
                onChange={handleChange}
                className="w-full border p-2 rounded"
                required
              />

              <input
                type="number"
                name="price"
                placeholder="Price"
                value={formData.price}
                onChange={handleChange}
                className="w-full border p-2 rounded"
                required
              />

              <input
                type="number"
                name="stock"
                placeholder="Stock"
                value={formData.stock}
                onChange={handleChange}
                className="w-full border p-2 rounded"
                required
              />

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-400 text-white rounded"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-4 py-2 bg-green-500 text-white rounded"
                >
                  {isEdit ? "Update" : "Add"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductManagement;
