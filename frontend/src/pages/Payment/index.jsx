import "./style.css";
import { FaFilter, FaDownload, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const transactions = [
  {
    id: "TXN-8001",
    customer: "John Smith",
    orderId: "ORD-1001",
    amount: "$24.50",
    method: "Credit Card",
    status: "Paid",
    date: "2025-11-28",
  },
  {
    id: "TXN-8002",
    customer: "Sarah Johnson",
    orderId: "ORD-1002",
    amount: "$18.75",
    method: "PayPal",
    status: "Paid",
    date: "2025-11-30",
  },
  {
    id: "TXN-8003",
    customer: "Mike Davis",
    orderId: "ORD-1003",
    amount: "$15.20",
    method: "Bank Transfer",
    status: "Pending",
    date: "2025-12-01",
  },
  {
    id: "TXN-8004",
    customer: "Emma Wilson",
    orderId: "ORD-1004",
    amount: "$12.00",
    method: "Credit Card",
    status: "Pending",
    date: "2025-12-01",
  },
  {
    id: "TXN-8005",
    customer: "James Brown",
    orderId: "ORD-1005",
    amount: "$22.40",
    method: "Debit Card",
    status: "Paid",
    date: "2025-12-01",
  },
  {
    id: "TXN-8006",
    customer: "Lisa Anderson",
    orderId: "ORD-1006",
    amount: "$28.90",
    method: "Credit Card",
    status: "Paid",
    date: "2025-12-01",
  },
  {
    id: "TXN-8007",
    customer: "David Miller",
    orderId: "ORD-1007",
    amount: "$35.50",
    method: "Credit Card",
    status: "Failed",
    date: "2025-11-29",
  },
  {
    id: "TXN-8008",
    customer: "Anna Taylor",
    orderId: "ORD-1008",
    amount: "$16.30",
    method: "PayPal",
    status: "Paid",
    date: "2025-11-27",
  },
];

function Payments() {
  return (
    <div className="payments-page">

      <div className="payments-header">
        <div>
          <h1>Payments & Transactions</h1>
          <p>Track and manage payment transactions</p>
        </div>

        <button className="export-btn">
          <FaDownload />
          Export
        </button>
      </div>

      <div className="summary-cards">

        <div className="summary-card">
          <h4>Total Amount</h4>
          <h2>$247.45</h2>
          <p>10 transactions</p>
        </div>

        <div className="summary-card">
          <h4>Paid</h4>
          <h2 className="paid-text">$152.95</h2>
          <p>6 transactions</p>
        </div>

        <div className="summary-card">
          <h4>Pending</h4>
          <h2 className="pending-text">$59.00</h2>
          <p>3 transactions</p>
        </div>

      </div>

      <div className="filter-section">

        <div className="filter-box">
          <FaFilter />
          <select>
            <option>All Status</option>
            <option>Paid</option>
            <option>Pending</option>
            <option>Failed</option>
          </select>
        </div>

      </div>

      <div className="table-container">

        <table>

          <thead>
            <tr>
              <th>Transaction ID</th>
              <th>Customer</th>
              <th>Order ID</th>
              <th>Amount</th>
              <th>Payment Method</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.customer}</td>
                <td>{item.orderId}</td>
                <td>{item.amount}</td>
                <td>{item.method}</td>

                <td>
                  <span className={`status ${item.status.toLowerCase()}`}>
                    {item.status}
                  </span>
                </td>

                <td>{item.date}</td>
              </tr>
            ))}
          </tbody>

        </table>

        <div className="table-footer">

          <p>Showing 1 to 8 of 10 transactions</p>

          <div className="pagination">
            <button>
              <FaChevronLeft />
            </button>

            <span>Page 1 of 2</span>

            <button>
              <FaChevronRight />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Payments;