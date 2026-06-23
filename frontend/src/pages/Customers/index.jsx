```jsx
import { Search, Mail, Phone, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import "./customers.css";

export default function Customers() {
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

  return (
    <div className="customers-page">
      <h1>Customer Management</h1>

      <p className="subtitle">
        View and manage customer information and order history
      </p>

      <div className="search-card">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by name, email, or phone..."
          />
        </div>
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
            {customers.map((customer) => (
              <tr key={customer.id}>
                <td>
                  <div className="customer-info">
                    <div className="avatar">
                      {customer.name.charAt(0)}
                    </div>

                    <div>
                      <div className="name">{customer.name}</div>
                      <div className="id">{customer.id}</div>
                    </div>
                  </div>
                </td>

                <td>
                  <div className="contact">
                    <div>
                      <Mail size={14} />
                      {customer.email}
                    </div>

                    <div>
                      <Phone size={14} />
                      {customer.phone}
                    </div>
                  </div>
                </td>

                <td>{customer.orders}</td>

                <td>{customer.lastOrder}</td>

                <td>{customer.spent}</td>

                <td>
                  <button className="view-btn">
                    <Eye size={14} />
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
            <button>
              <ChevronLeft size={16} />
            </button>

            <span>Page 1 of 2</span>

            <button>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
```
