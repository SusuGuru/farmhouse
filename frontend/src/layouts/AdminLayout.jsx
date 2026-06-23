import { Outlet, Link } from "react-router-dom";
import "./admin.css";

export default function AdminLayout() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <h2>Grocery Admin</h2>

        <nav>
          <Link to="/">Dashboard</Link>
          <Link to="/orders/my-orders">My Orders</Link>
          <Link to="/orders/history">Order History</Link>
          <Link to="/farms-products">Farms & Products</Link>
          <Link to="/customers">Customers</Link>
          <Link to="/payment">Payments</Link>
          <Link to="/settings">Settings</Link>
        </nav>
      </aside>

      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}