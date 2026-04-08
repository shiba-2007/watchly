import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaBoxOpen,
  FaProductHunt,
  FaSignOutAlt,
} from "react-icons/fa";

const UserManagement = () => {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState(null);

  const linkStyle = ({ isActive }) =>
    `flex items-center gap-3 px-6 py-3 rounded-md font-medium ${
      isActive
        ? "bg-amber-500 text-white"
        : "text-gray-300 hover:bg-amber-500 hover:text-white"
    }`;

  const handleLogout = () => {
    navigate("/", { replace: true });
  };

  //  FETCH USERS 
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await fetch("http://localhost:3001/users");
      const data = await response.json();

      //  Force default status if missing
      const fixedUsers = data.map((user) => ({
        ...user,
        status: user.status ? user.status : "Active",
      }));

      setUsers(fixedUsers);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  //  DELETE USER 
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete?")) return;

    try {
      await fetch(`http://localhost:3001/users/${id}`, {
        method: "DELETE",
      });
      fetchUsers();
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  //  BLOCK / UNBLOCK 
  const handleBlock = async (user) => {
    const statusValue = (user.status || "Active").toLowerCase();
    const isActive = statusValue === "active";

    const updatedStatus = isActive ? "Blocked" : "Active";

    try {
      await fetch(`http://localhost:3001/users/${user.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: updatedStatus }),
      });

      fetchUsers();
    } catch (error) {
      console.error("Block error:", error);
    }
  };

  //  EDIT MODAL 
  const handleEdit = (user) => {
    setEditUser({ ...user });
    setShowModal(true);
  };

  const handleChange = (e) => {
    setEditUser({
      ...editUser,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();

    try {
      await fetch(`http://localhost:3001/users/${editUser.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editUser),
      });

      setShowModal(false);
      fetchUsers();
    } catch (error) {
      console.error("Update error:", error);
    }
  };

  //  STATUS COLOR 
  const getStatusColor = (status) => {
    const statusValue = (status || "Active").toLowerCase();
    const isActive = statusValue === "active";

    return isActive
      ? "bg-green-100 text-green-600"
      : "bg-red-100 text-red-600";
  };

  if (loading) return <h2 className="p-6">Loading users...</h2>;

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="bg-gray-900 text-white w-60">
        <div className="p-5 text-xl font-bold">Admin</div>
        <nav className="mt-6">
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

      {/* Main */}
      <div className="flex-1 p-6">
        <h2 className="text-2xl font-bold mb-6">
          Users Management
        </h2>

        <div className="bg-white p-6 rounded-lg shadow overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-200 uppercase text-sm">
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Role</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => {
                const statusValue =
                  (user.status || "Active").toLowerCase();
                const isActive = statusValue === "active";

                return (
                  <tr key={user.id} className="border-b">
                    <td className="p-3">{user.name}</td>
                    <td className="p-3">{user.email}</td>
                    <td className="p-3">{user.role}</td>

                    <td className="p-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                          user.status
                        )}`}
                      >
                        {user.status || "Active"}
                      </span>
                    </td>

                    <td className="p-3 text-center space-x-2">
                      <button
                        onClick={() => handleEdit(user)}
                        className="px-2 py- bg-blue-500 text-white rounded"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleBlock(user)}
                        className="px-2 py- bg-yellow-500 text-white rounded"
                      >
                        {isActive ? "Block" : "Unblock"}
                      </button>

                      <button
                        onClick={() => handleDelete(user.id)}
                        className="px-2 py- bg-red-500 text-white rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {users.length === 0 && (
            <p className="text-center mt-4 text-gray-500">
              No users available
            </p>
          )}
        </div>
      </div>

      {/* Edit Modal */}
      {showModal && editUser && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg w-96 shadow-lg">
            <h3 className="text-xl font-bold mb-4">
              Edit User
            </h3>

            <form
              onSubmit={handleUpdateUser}
              className="space-y-4"
            >
              <input
                type="text"
                name="name"
                value={editUser.name}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />

              <input
                type="email"
                name="email"
                value={editUser.email}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />

              <select
                name="role"
                value={editUser.role}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              >
                <option value="User">User</option>
                <option value="Admin">Admin</option>
              </select>

              <select
                name="status"
                value={editUser.status}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              >
                <option value="Active">Active</option>
                <option value="Blocked">Blocked</option>
              </select>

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
                  className="px-4 py-2 bg-green-600 text-white rounded"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
