import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaBoxOpen,
  FaProductHunt,
  FaSignOutAlt,
} from "react-icons/fa";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const COLORS = ["#4CAF50", "#FFC107", "#F44336", "#2196F3"];

function Dashboard() {
  const navigate = useNavigate();

  // Dashboard States
  const [usersCount, setUsersCount] = useState(0);
  const [ordersCount, setOrdersCount] = useState(0);
  const [productsCount, setProductsCount] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);

  const [barData, setBarData] = useState([]);
  const [pieData, setPieData] = useState([]);
  const [loading, setLoading] = useState(true);

  const linkStyle = ({ isActive }) =>
    `flex items-center gap-3 px-6 py-3 rounded-md font-medium transition-all duration-300 ${
      isActive
        ? "bg-amber-500 text-white"
        : "text-gray-300 hover:bg-amber-500 hover:text-white"
    }`;

  const handleLogout = () => {
    navigate("/", { replace: true });
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [usersRes, ordersRes, productsRes] = await Promise.all([
        fetch("http://localhost:3001/users"),
        fetch("http://localhost:3001/orders"),
        fetch("http://localhost:3001/products"),
      ]);

      const usersData = await usersRes.json();
      const ordersData = await ordersRes.json();
      const productsData = await productsRes.json();

      setUsersCount(usersData?.length || 0);
      setOrdersCount(ordersData?.length || 0);
      setProductsCount(productsData?.length || 0);

      // Calculate Revenue
      const revenue = (ordersData || []).reduce(
        (sum, order) => sum + Number(order.total || 0),
        0
      );
      setTotalRevenue(revenue);

      // Bar Chart Data (Revenue per Order)
      const formattedBar =
        ordersData.length > 0
          ? ordersData.map((order, index) => ({
              name: `Order ${index + 1}`,
              orders: Number(order.total || 0),
            }))
          : [{ name: "No Orders", orders: 0 }];

      setBarData(formattedBar);

      // Pie Chart Data (Order Status Count)
      const statusCount = {};
      ordersData.forEach((order) => {
        const status = order.status || "Pending";
        statusCount[status] = (statusCount[status] || 0) + 1;
      });

      const formattedPie =
        Object.keys(statusCount).length > 0
          ? Object.keys(statusCount).map((status) => ({
              name: status,
              value: statusCount[status],
            }))
          : [{ name: "No Orders", value: 1 }];

      setPieData(formattedPie);

      setLoading(false);
    } catch (error) {
      console.error("Dashboard API error:", error);
      setLoading(false);
    }
  };

  if (loading) return <h2 className="p-10">Loading Dashboard...</h2>;

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="bg-gray-900 text-white w-60">
        <div className="p-5 text-xl font-bold">Admin</div>

        <nav className="flex-1 mt-6">
          <ul className="space-y-2">
            <li>
              <NavLink to="/admin/dashboard" className={linkStyle}>
                <FaHome />
                Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/usermanagement" className={linkStyle}>
                <FaUsers />
                Users
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/ordermanagement" className={linkStyle}>
                <FaBoxOpen />
                Orders
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/productsmanagement" className={linkStyle}>
                <FaProductHunt />
                Products
              </NavLink>
            </li>
            <li>
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-6 py-3 hover:bg-red-500 rounded-md w-full"
              >
                <FaSignOutAlt />
                Logout
              </button>
            </li>
          </ul>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        {/* Cards */}
        <div style={cardContainer}>
          <div style={{ ...cardStyle, background: "#2196f3" }}>
            <h4>Total Revenue</h4>
            <h2>₹ {totalRevenue}</h2>
          </div>

          <div style={{ ...cardStyle, background: "#4CAF50" }}>
            <h4>Total Orders</h4>
            <h2>{ordersCount}</h2>
          </div>

          <div style={{ ...cardStyle, background: "#FFC107" }}>
            <h4>Total Users</h4>
            <h2>{usersCount}</h2>
          </div>

          <div style={{ ...cardStyle, background: "#9C27B0" }}>
            <h4>Total Products</h4>
            <h2>{productsCount}</h2>
          </div>
        </div>

        {/* Charts */}
        <div style={{ display: "flex", gap: "20px", marginTop: "60px" }}>
          {/* Bar Chart */}
          <div style={chartBox}>
            <h4>Orders Revenue Overview</h4>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="orders" fill="#2196F3" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Donut Chart */}
          <div style={chartBox}>
            <h4>Orders Status</h4>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Styles */
const cardContainer = {
  display: "flex",
  gap: "20px",
  flexWrap: "wrap",
};

const cardStyle = {
  flex: 1,
  minWidth: "200px",
  padding: "20px",
  borderRadius: "10px",
  color: "white",
};

const chartBox = {
  flex: 1,
  background: "#fff",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 0 10px rgba(0,0,0,0.1)",
};

export default Dashboard;
