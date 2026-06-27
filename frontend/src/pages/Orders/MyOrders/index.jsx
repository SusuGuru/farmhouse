// src/pages/orders/myorders/index.jsx

import { useState } from "react";
import "./style.css";
      import { FiSearch } from "react-icons/fi";
      
export default function MyOrders() {
  const [statusFilter, setStatusFilter] = useState("All");

  const orders = [
    {
      id: "ORD-1001",
      customer: "John Smith",
      product: "Organic Tomatoes ...",
      qty: 5,
      price: "$24.50",
      status: "Delivered",
      date: "2025-11-28",
    },
    {
      id: "ORD-1002",
      customer: "Sarah Johnson",
      product: "Farm Eggs ...",
      qty: 4,
      price: "$18.75",
      status: "Out for Delivery",
      date: "2025-11-30",
    },
    {
      id: "ORD-1003",
      customer: "Mike Davis",
      product: "Fresh Apples ...",
      qty: 7,
      price: "$15.20",
      status: "Confirmed",
      date: "2025-12-01",
    },
    {
      id: "ORD-1004",
      customer: "Emma Wilson",
      product: "Organic Carrots ...",
      qty: 5,
      price: "$12.00",
      status: "Pending",
      date: "2025-12-01",
    },
    {
      id: "ORD-1005",
      customer: "James Brown",
      product: "Fresh Bread ...",
      qty: 3,
      price: "$22.40",
      status: "Pending",
      date: "2025-12-01",
    },
    {
      id: "ORD-1006",
      customer: "Lisa Anderson",
      product: "Fresh Strawberries ...",
      qty: 3,
      price: "$28.90",
      status: "Confirmed",
      date: "2025-12-01",
    },
  ];

  const filtered =
    statusFilter === "All"
      ? orders
      : orders.filter((o) => o.status === statusFilter);

  return (
    <div className="orders-page">

      <div className="orders-header">
        <h2>Orders Management</h2>
        <p>Manage and track all customer orders</p>
      </div>

      {/* Search */}

      <div className="card search-card">
        <div className="search-box">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search by customer name or order ID..."
          />
        </div>
      </div>

      {/* Filters */}

      <div className="card filter-card">

        <p className="filter-title">Filter by Status:</p>

        <div className="filter-buttons">
          {[
            "All",
            "Pending",
            "Confirmed",
            "Out for Delivery",
            "Delivered",
            "Cancelled",
          ].map((item) => (
            <button
              key={item}
              className={statusFilter === item ? "active" : ""}
              onClick={() => setStatusFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}

      <div className="card table-card">

        <table>

          <thead>

            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Product Quantity</th>
              <th>Total Price</th>
              <th>Actions</th>
              <th>Date</th>
            </tr>

          </thead>

          <tbody>

            {filtered.map((order) => (

              <tr key={order.id}>

                <td>{order.id}</td>

                <td>{order.customer}</td>

                <td>{order.product}</td>

                <td>{order.qty}</td>

                <td>{order.price}</td>

                <td>

                  <select defaultValue={order.status}>

                    <option>Pending</option>
                    <option>Confirmed</option>
                    <option>Out for Delivery</option>
                    <option>Delivered</option>
                    <option>Cancelled</option>

                  </select>

                </td>

                <td>{order.date}</td>

              </tr>

            ))}

          </tbody>

        </table>

        <div className="table-footer">

          <span>Showing 1 to 6 of 8 orders</span>

          <div className="pagination">

            <button>&lt;</button>

            <span>Page 1 of 2</span>

            <button>&gt;</button>

          </div>

        </div>

      </div>

    </div>
  );
}