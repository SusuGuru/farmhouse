import { useState } from "react";
import { FiSearch, FiMail, FiPhone, FiEye } from "react-icons/fi";
import "./style.css";

export default function Customers() {
  const [search, setSearch] = useState("");

  const customers = [
    {
      id: "C001",
      name: "John Smith",
      email: "john.smith@email.com",
      phone: "+1 (555) 100-0001",
      orders: 23,
      lastOrder: "2025-11-28",
      spent: "$456.80",
    },
    {
      id: "C002",
      name: "Sarah Johnson",
      email: "sarah.j@email.com",
      phone: "+1 (555) 100-0002",
      orders: 18,
      lastOrder: "2025-11-30",
      spent: "$342.50",
    },
    {
      id: "C003",
      name: "Mike Davis",
      email: "mike.davis@email.com",
      phone: "+1 (555) 100-0003",
      orders: 31,
      lastOrder: "2025-12-01",
      spent: "$678.90",
    },
    {
      id: "C004",
      name: "Emma Wilson",
      email: "emma.w@email.com",
      phone: "+1 (555) 100-0004",
      orders: 12,
      lastOrder: "2025-12-01",
      spent: "$234.20",
    },
    {
      id: "C005",
      name: "James Brown",
      email: "james.brown@email.com",
      phone: "+1 (555) 100-0005",
      orders: 27,
      lastOrder: "2025-12-01",
      spent: "$523.70",
    },
    {
      id: "C006",
      name: "Lisa Anderson",
      email: "lisa.a@email.com",
      phone: "+1 (555) 100-0006",
      orders: 15,
      lastOrder: "2025-12-01",
      spent: "$389.40",
    },
    {
      id: "C007",
      name: "David Miller",
      email: "david.m@email.com",
      phone: "+1 (555) 100-0007",
      orders: 8,
      lastOrder: "2025-11-29",
      spent: "$156.30",
    },
    {
      id: "C008",
      name: "Anna Taylor",
      email: "anna.taylor@email.com",
      phone: "+1 (555) 100-0008",
      orders: 42,
      lastOrder: "2025-11-27",
      spent: "$892.10",
    },
  ];

  const filtered = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(search.toLowerCase()) ||
      customer.email.toLowerCase().includes(search.toLowerCase()) ||
      customer.phone.includes(search)
  );

  return (
    <div className="customers-page">
      <div className="page-header">
        <h2>Customer Management</h2>
        <p>View and manage customer information and order history</p>
      </div>

      <div className="search-card">
        <FiSearch className="search-icon" />

        <input
          type="text"
          placeholder="Search by name, email, or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="table-card">
        <table>

          <thead>
            <tr>
              <th>Customer Name</th>
              <th>Contact</th>
              <th>Total Orders</th>
              <th>Last Order</th>
              <th>Total Spent</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {filtered.map((customer) => (

              <tr key={customer.id}>

                <td>

                  <div className="customer-cell">

                    <div className="avatar">
                      {customer.name.charAt(0)}
                    </div>

                    <div>
                      <strong>{customer.name}</strong>
                      <p>{customer.id}</p>
                    </div>

                  </div>

                </td>

                <td>

                  <div className="contact-info">

                    <span>
                      <FiMail />
                      {customer.email}
                    </span>

                    <span>
                      <FiPhone />
                      {customer.phone}
                    </span>

                  </div>

                </td>

                <td>{customer.orders}</td>

                <td>{customer.lastOrder}</td>

                <td>{customer.spent}</td>

                <td>
                  <button className="view-btn">
                    <FiEye />
                    View Details
                  </button>
                </td>

              </tr>

            ))}

          </tbody>

        </table>

        <div className="table-footer">

          <span>Showing 1 to 8 of 10 customers</span>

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