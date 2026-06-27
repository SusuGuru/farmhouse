      import { FiSearch } from "react-icons/fi";
import { useState } from "react";
import "./style.css";

export default function OrderHistory() {
  const [search, setSearch] = useState("");

  const orders = [
    {
      id: "ORD-1001",
      customer: "John Smith",
      product: "Organic Tomatoes ...",
      quantity: 5,
      price: "$24.50",
      status: "Delivered",
      date: "2025-11-28",
    },
    {
      id: "ORD-1008",
      customer: "Anna Taylor",
      product: "Organic Spinach ...",
      quantity: 3,
      price: "$16.30",
      status: "Delivered",
      date: "2025-11-27",
    },
    {
      id: "ORD-1007",
      customer: "David Miller",
      product: "Free Range Chicken ...",
      quantity: 3,
      price: "$35.50",
      status: "Cancelled",
      date: "2025-11-29",
    },
    {
      id: "ORD-0995",
      customer: "Rachel Green",
      product: "Organic Apples ...",
      quantity: 8,
      price: "$29.50",
      status: "Delivered",
      date: "2025-11-26",
    },
    {
      id: "ORD-0982",
      customer: "Monica Geller",
      product: "Farm Fresh Eggs ...",
      quantity: 3,
      price: "$22.00",
      status: "Cancelled",
      date: "2025-11-25",
    },
    {
      id: "ORD-0976",
      customer: "Chandler Bing",
      product: "Fresh Strawberries ...",
      quantity: 5,
      price: "$48.85",
      status: "Delivered",
      date: "2025-11-24",
    },
    {
      id: "ORD-0963",
      customer: "Ross Geller",
      product: "Organic Carrots ...",
      quantity: 6,
      price: "$17.00",
      status: "Delivered",
      date: "2025-11-23",
    },
    {
      id: "ORD-0951",
      customer: "Joey Tribbiani",
      product: "Free Range Chicken ...",
      quantity: 5,
      price: "$69.60",
      status: "Cancelled",
      date: "2025-11-22",
    },
  ];

  const filteredOrders = orders.filter(
    (order) =>
      order.customer.toLowerCase().includes(search.toLowerCase()) ||
      order.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="orders-page">
      <div className="orders-header">
        <h2>Order History</h2>
        <p>View all completed and cancelled orders</p>
      </div>

<div className="card search-card">
  <div className="search-box">
    <FiSearch className="search-icon" />

    <input
      type="text"
      placeholder="Search by customer name or order ID..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  </div>
</div>

      <div className="card table-card">
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Product Quantity</th>
              <th>Price</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {filteredOrders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.product}</td>
                <td>{order.quantity}</td>
                <td>{order.price}</td>

                <td>
                  <span
                    className={`status-badge ${
                      order.status === "Delivered"
                        ? "delivered"
                        : "cancelled"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>

                <td>{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="table-footer">
          <span>Showing 1 to 8 of 8 orders</span>

          <div className="pagination">
            <button>&lt;</button>
            <span>Page 1 of 1</span>
            <button>&gt;</button>
          </div>
        </div>
      </div>
    </div>
  );
}