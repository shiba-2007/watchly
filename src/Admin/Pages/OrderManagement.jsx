import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaBoxOpen,
  FaProductHunt,
  FaSignOutAlt,
} from "react-icons/fa";0

function OrderManagement() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [updatedStatus, setUpdatedStatus] = useState("");

  const linkStyle = ({ isActive }) =>
    `flex items-center gap-3 px-6 py-3 rounded-md font-medium transition-all duration-300 ${
      isActive
        ? "bg-amber-500 text-white"
        : "text-gray-300 hover:bg-amber-500 hover:text-white"
    }`;

  const handleLogout = () => {
    navigate("/login");
  };

  // ✅ Fetch Orders
  const fetchOrders = async () => {
    try {
      const res = await fetch("http://localhost:3001/orders");
      const data = await res.json();
      setOrders(data);
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // ✅ View Order
  const handleView = (order) => {
    setSelectedOrder(order);
    setUpdatedStatus(order.status);
  };

  // ✅ Update Status
  const handleStatusUpdate = async () => {
    try {
      await fetch(`http://localhost:3001/orders/${selectedOrder.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...selectedOrder,
          status: updatedStatus,
        }),
      });

      fetchOrders();
      setSelectedOrder(null);
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  // Delete Order
  const handleDeleteOrder = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this order?"
    );

    if (!confirmDelete) return;

    try {
      await fetch(`http://localhost:3001/orders/${id}`, {
        method: "DELETE",
      });

      fetchOrders();
      setSelectedOrder(null);
    } catch (error) {
      console.error("Error deleting order:", error);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <div className="bg-gray-900 text-white w-60">
        <div className="p-5 text-xl font-bold">Admin</div>

        <nav className="flex-1 mt-6">
          <ul className="space-y-2">
            <li>
              <NavLink to="/admin/dashboard" className={linkStyle}>
                <FaHome className="text-xl min-w-[24px]" />
                <span>Dashboard</span>
              </NavLink>
            </li>

            <li>
              <NavLink to="/admin/usermanagement" className={linkStyle}>
                <FaUsers className="text-xl min-w-[24px]" />
                <span>Users</span>
              </NavLink>
            </li>

            <li>
              <NavLink to="/admin/ordermanagement" className={linkStyle}>
                <FaBoxOpen className="text-xl min-w-[24px]" />
                <span>Orders</span>
              </NavLink>
            </li>

            <li>
              <NavLink to="/admin/productsmanagement" className={linkStyle}>
                <FaProductHunt className="text-xl min-w-[24px]" />
                <span>Products</span>
              </NavLink>
            </li>

            <li>
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-6 py-3 hover:bg-red-500 rounded-md w-full"
              >
                <FaSignOutAlt className="text-xl min-w-[24px]" />
                <span>Logout</span>
              </button>
            </li>
          </ul>
        </nav>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-6">
        <h2 className="text-xl font-bold mb-4">Orders Management</h2>

        <table className="w-full border bg-white">
          <thead>
            <tr className="bg-gray-200 text-center">
              <th>ID</th>
              <th>User Email</th>
              <th>Products</th>
              <th>Total</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="text-center border">

                <td className="p-4 space-x-2">{order.id}</td>
                <td>{order.userEmail}</td>

                <td className="p-4 space-x-2">
                  {order.items?.map((item) => item.title).join(", ")}
                </td>

                <td className="p-4 space-x-2">

                  ₹ 
                  {order.total}</td>
                <td>{order.status}</td>

                <td className=" p-4 space-x-2">
                  <button
                    onClick={() => handleView(order)}
                    className="bg-blue-500 text-white px-3 py-0 rounded"
                  >
                    View / Edit
                  </button>

                  <button
                    onClick={() => handleDeleteOrder(order.id)}
                    className="bg-red-600 text-white px-3 py- rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white w-96 p-5 rounded shadow-lg">
            <h3 className="text-lg font-bold mb-3">
              Edit Order #{selectedOrder.id}
            </h3>

            <p><strong>User:</strong> {selectedOrder.userEmail}</p>

            <div className="mt-3">
              <strong>Items:</strong>
              <ul className="list-disc pl-5">
                {selectedOrder.items?.map((item, index) => (
                  <li key={index}>
                    {item.title} × {item.quantity} — ₹ {item.price}
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-2 font-semibold ">
              Total: ₹ {selectedOrder.total}
            </p>

            <div className="mt-4 ">
              <label className="block font-semibold mb-1 ">
                Update Status
              </label>
              <select
                value={updatedStatus}
                onChange={(e) => setUpdatedStatus(e.target.value)}
                className="w-full border p-2 rounded"
              >
                <option value="Placed">Placed</option>
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>

            <div className="flex justify-between mt-5">
              <button
                onClick={() => setSelectedOrder(null)}
                className="bg-gray-500 text-white px-4 py-1 rounded"
              >
                Close
              </button>

              <button
                onClick={() => handleDeleteOrder(selectedOrder.id)}
                className="bg-red-600 text-white px-4 py-1 rounded"
              >
                Delete
              </button>

              <button
                onClick={handleStatusUpdate}
                className="bg-green-600 text-white px-4 py-1 rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default OrderManagement;