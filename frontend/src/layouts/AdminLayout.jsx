import { useState } from "react";
import { Outlet, NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  FiGrid,
  FiShoppingCart,
  FiUsers,
  FiSettings,
  FiLogOut,
  FiChevronDown,
  FiCreditCard,
} from "react-icons/fi";
import { PiPlantLight } from "react-icons/pi";
import { GiFarmTractor } from "react-icons/gi";
import "./admin.css";

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const [ordersOpen, setOrdersOpen] = useState(
  location.pathname.startsWith("/orders")
);
  const handleLogout = () => {
    navigate("/login");
  };

  const ordersActive = location.pathname.startsWith("/orders");

  return (
    <div className="admin-layout">

      {/* Sidebar */}
      <aside className="sidebar">

        {/* Logo */}
        <div className="sidebar-logo">
          <div className="logo-icon">
  <FiShoppingCart />
</div>
          <h2>Grocery Admin</h2>
        </div>

        <div className="sidebar-content">

          <nav className="sidebar-menu">

            {/* Dashboard */}
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                isActive ? "menu-item active" : "menu-item"
              }
            >
              <FiGrid />
              <span>Dashboard</span>
            </NavLink>

            {/* Orders */}
            <div className="menu-group">
              <div
                className={ordersActive ? "menu-item active" : "menu-item"}
                onClick={() => setOrdersOpen(!ordersOpen)}
              >
                <div className="menu-left">
                  <FiShoppingCart />
                  <span>Orders</span>
                </div>

                <FiChevronDown
                  className={ordersOpen ? "chevron rotate" : "chevron"}
                />
              </div>

              {ordersOpen && (
                <div className="submenu">
                  <NavLink
                    to="/orders/my-orders"
                    className={({ isActive }) =>
                      isActive ? "submenu-item active" : "submenu-item"
                    }
                  >
                    <span className="dot"></span>
                    My Orders
                  </NavLink>

                  <NavLink
                    to="/orders/history"
                    className={({ isActive }) =>
                      isActive ? "submenu-item active" : "submenu-item"
                    }
                  >
                    <span className="dot"></span>
                    Order History
                  </NavLink>
                </div>
              )}
            </div>

            {/* Farms */}
            <NavLink
  to="/farms-products"
  className={({ isActive }) =>
    isActive ? "menu-item active" : "menu-item"
  }
>
  <PiPlantLight />
  <span>Farms & Products</span>
</NavLink>

            {/* Customers */}
            <NavLink
              to="/customers"
              className={({ isActive }) =>
                isActive ? "menu-item active" : "menu-item"
              }
            >
              <FiUsers />
              <span>Customers</span>
            </NavLink>

            {/* Payments */}
            <NavLink
              to="/payment"
              className={({ isActive }) =>
                isActive ? "menu-item active" : "menu-item"
              }
            >
              <FiCreditCard />
              <span>Payments</span>
            </NavLink>

            {/* Settings */}
            <NavLink
              to="/settings"
              className={({ isActive }) =>
                isActive ? "menu-item active" : "menu-item"
              }
            >
              <FiSettings />
              <span>Settings</span>
            </NavLink>

          </nav>

          {/* Logout */}
          <button className="logout-btn" onClick={handleLogout}>
            <FiLogOut />
            Logout
          </button>

        </div>

      </aside>

      {/* Main Content */}
      <main className="main-content">
        <Outlet />
      </main>

    </div>
  );
}