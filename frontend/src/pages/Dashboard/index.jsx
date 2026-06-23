import "./dashboard.css";
import {
  ShoppingCart,
  Truck,
  CheckCircle,
  XCircle,
} from "lucide-react";

import {
  Line,
  Bar,
  Pie,
} from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  BarElement,
  Tooltip,
  Legend
);

export default function Dashboard() {
  const stats = [
    {
      title: "Total Orders",
      value: "1,245",
      icon: <ShoppingCart size={24} />,
      growth: "+12.5%",
    },
    {
      title: "Processing",
      value: "48",
      icon: <Truck size={24} />,
      growth: "+3.2%",
    },
    {
      title: "Confirmed",
      value: "125",
      icon: <CheckCircle size={24} />,
      growth: "+5.8%",
    },
    {
      title: "Cancelled",
      value: "18",
      icon: <XCircle size={24} />,
      growth: "-1.5%",
    },
  ];

  const weeklyRevenue = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Sales ($)",
        data: [4200, 5100, 3900, 6200, 7500, 9000, 6700],
        borderColor: "#10b981",
      },
    ],
  };

  const weeklyOrders = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Orders",
        data: [45, 52, 38, 61, 78, 93, 70],
        backgroundColor: "#1d4ed8",
      },
    ],
  };

  const pieData = {
    labels: [
      "Milk",
      "Tomatoes",
      "Eggs",
      "Carrots",
      "Lettuce",
    ],
    datasets: [
      {
        data: [21, 23, 17, 15, 13],
      },
    ],
  };

  return (
    <div className="dashboard">
      <h1>Dashboard Overview</h1>
      <p>Welcome back! Here's what's happening today.</p>

      <div className="stats-grid">
        {stats.map((item, index) => (
          <div className="stat-card" key={index}>
            <div className="icon">{item.icon}</div>

            <div>
              <h4>{item.title}</h4>
              <h2>{item.value}</h2>
            </div>

            <span>{item.growth}</span>
          </div>
        ))}
      </div>

      <div className="actions">
        <button>Add Product</button>
        <button>Add Farm</button>
        <button>Process Orders</button>
        <button>Order History</button>
      </div>

      <div className="charts-grid">
        <div className="card">
          <h3>Weekly Revenue</h3>
          <Line data={weeklyRevenue} />
        </div>

        <div className="card">
          <h3>Weekly Orders</h3>
          <Bar data={weeklyOrders} />
        </div>

        <div className="card">
          <h3>Product Performance</h3>
          <Pie data={pieData} />
        </div>

        <div className="card">
          <h3>Farm Performance</h3>
          <Pie data={pieData} />
        </div>
      </div>
    </div>
  );
}