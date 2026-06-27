import { useNavigate } from "react-router-dom";
import "./style.css";
import {
  FaShoppingCart,
  FaTruck,
  FaCheckCircle,
  FaTimesCircle,
  FaPlus
} from "react-icons/fa";
import { FiShoppingCart, FiClock } from "react-icons/fi";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

const weeklyRevenue = [
  { day: "Mon", sales: 4200 },
  { day: "Tue", sales: 5100 },
  { day: "Wed", sales: 3900 },
  { day: "Thu", sales: 6200 },
  { day: "Fri", sales: 7500 },
  { day: "Sat", sales: 9000 },
  { day: "Sun", sales: 6700 }
];

const weeklyOrders = [
  { day: "Mon", orders: 45 },
  { day: "Tue", orders: 52 },
  { day: "Wed", orders: 38 },
  { day: "Thu", orders: 61 },
  { day: "Fri", orders: 78 },
  { day: "Sat", orders: 94 },
  { day: "Sun", orders: 70 }
];

const monthlyRevenue = [
  { month: "Jan", sales: 25000 },
  { month: "Feb", sales: 28000 },
  { month: "Mar", sales: 32000 },
  { month: "Apr", sales: 29500 },
  { month: "May", sales: 36500 },
  { month: "Jun", sales: 40000 }
];

const monthlyOrders = [
  { month: "Jan", orders: 250 },
  { month: "Feb", orders: 280 },
  { month: "Mar", orders: 315 },
  { month: "Apr", orders: 300 },
  { month: "May", orders: 350 },
  { month: "Jun", orders: 395 }
];

const productData = [
  { name: "Fresh Milk", value: 21 },
  { name: "Organic Tomatoes", value: 23 },
  { name: "Organic Apples", value: 11 },
  { name: "Green Lettuce", value: 13 },
  { name: "Organic Carrots", value: 15 },
  { name: "Free Range Eggs", value: 17 }
];

const farmData = [
  { name: "Sunrise Dairy", value: 23 },
  { name: "Green Valley Farm", value: 27 },
  { name: "Meadow Fresh", value: 14 },
  { name: "Happy Hen Ranch", value: 16 },
  { name: "Orchard Hills", value: 20 }
];

const colors = [
  "#0d6efd",
  "#ff2d2d",
  "#8b5cf6",
  "#10b981",
  "#ff6b00",
  "#f59e0b"
];

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard">

      <div className="header">
        <h1>Dashboard Overview</h1>
        <p>Welcome back! Here's what's happening with your store today.</p>
      </div>

      <div className="stats">

        <div className="card">
  <div className="card-header">
    <div className="icon blue">
      <FaShoppingCart />
    </div>
    <small>+12.5%</small>
  </div>

  <div className="card-body">
    <span>Total Orders</span>
    <h3>1,245</h3>
  </div>
</div>

        <div className="card">
  <div className="card-header">
    <div className="icon yellow">
      <FaTruck />
    </div>
    <small>+3.2%</small>
  </div>

  <div className="card-body">
    <span>Processing</span>
    <h3>48</h3>
  </div>
</div>

        <div className="card">
  <div className="card-header">
    <div className="icon lightblue">
      <FaCheckCircle />
    </div>
    <small>+5.8%</small>
  </div>

  <div className="card-body">
    <span>Confirmed</span>
    <h3>125</h3>
  </div>
</div>

        <div className="card">
  <div className="card-header">
    <div className="icon purple">
      <FaTruck />
    </div>
    <small>+2.1%</small>
  </div>

  <div className="card-body">
    <span>Out for Delivery</span>
    <h3>32</h3>
  </div>
</div>

       <div className="card">
  <div className="card-header">
    <div className="icon red">
      <FaTimesCircle />
    </div>
    <small className="negative">-1.5%</small>
  </div>

  <div className="card-body">
    <span>Cancelled</span>
    <h3>18</h3>
  </div>
</div>

      </div>

      <div className="quick-actions">
  <h3>Quick Actions</h3>

  <div className="buttons">
   <button
    className="green"
    onClick={() => navigate("/add-product")}
>
    <FaPlus /> Add Product
</button>

<button
    className="blue-btn"
    onClick={() => navigate("/add-farm")}
>
    <FaPlus /> Add Farm
</button>

    <button
  className="purple-btn"
  onClick={() => navigate("/orders/my-orders")}
>
  <FiShoppingCart /> Process Orders
</button>

    <button
  className="orange-btn"
  onClick={() => navigate("/orders/history")}
>
  <FiClock /> Order History
</button>
  </div>
</div>

      <div className="charts-grid">

        <div className="chart-card">
          <h3>Weekly Revenue</h3>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyRevenue}>
              <CartesianGrid strokeDasharray="3 3"/>
              <XAxis dataKey="day"/>
              <YAxis/>
              <Tooltip/>
              <Legend/>
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#10b981"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Weekly Orders</h3>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyOrders}>
              <CartesianGrid strokeDasharray="3 3"/>
              <XAxis dataKey="day"/>
              <YAxis/>
              <Tooltip/>
              <Legend/>
              <Bar dataKey="orders" fill="#0d6efd"/>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Product Performance</h3>

          <ResponsiveContainer width="100%" height={300}>
  <PieChart>
    <Pie
      data={productData}
      dataKey="value"
      nameKey="name"
      cx="50%"
      cy="50%"
      outerRadius={80}
      label={({ name, percent }) =>
        `${name}: ${(percent * 100).toFixed(0)}%`
      }
    >
      {productData.map((_, index) => (
        <Cell
          key={index}
          fill={colors[index % colors.length]}
        />
      ))}
    </Pie>

    <Tooltip />
  </PieChart>
</ResponsiveContainer>
</div>

        <div className="chart-card">
          <h3>Farm Performance</h3>

          <ResponsiveContainer width="100%" height={300}>
  <PieChart>
    <Pie
      data={farmData}
      dataKey="value"
      nameKey="name"
      cx="50%"
      cy="50%"
      outerRadius={80}
      label={({ name, percent }) =>
        `${name}: ${(percent * 100).toFixed(0)}%`
      }
    >
      {farmData.map((_, index) => (
        <Cell
          key={index}
          fill={colors[index % colors.length]}
        />
      ))}
    </Pie>

    <Tooltip />
  </PieChart>
</ResponsiveContainer>
</div>

        <div className="chart-card">
          <h3>Monthly Revenue</h3>

          <ResponsiveContainer width="100%" height={300}>
  <LineChart data={monthlyRevenue}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="month" />
    <YAxis />
    <Tooltip />
    <Legend />
    <Line
      type="monotone"
      dataKey="sales"
      stroke="#10b981"
    />
  </LineChart>
</ResponsiveContainer>
        </div>
        <div className="chart-card">
          <h3>Monthly Orders</h3>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyOrders}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="orders" fill="#0d6efd" />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;