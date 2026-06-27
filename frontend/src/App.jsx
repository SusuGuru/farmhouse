import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import AdminLayout from "./layouts/AdminLayout";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

import MyOrders from "./pages/Orders/MyOrders";
import OrderHistory from "./pages/Orders/OrderHistory";

import FarmsProducts from "./pages/FarmsProducts";

import Customers from "./pages/Customers";

import Payment from "./pages/Payment";
import Settings from "./pages/Settings";
import AddProduct from "./pages/add-product";
import AddFarm from "./pages/add-farm";
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Default Route */}
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        {/* Login */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* Admin Layout */}
        <Route element={<AdminLayout />}>

          {/* Dashboard */}
          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          {/* Orders */}
          <Route
            path="/orders/my-orders"
            element={<MyOrders />}
          />

          <Route
            path="/orders/history"
            element={<OrderHistory />}
          />

          {/* Farms & Products */}
          <Route
            path="/farms-products"
            element={<FarmsProducts />}
          />

          {/* Customers */}
          <Route
            path="/customers"
            element={<Customers />}
          />

          {/* Payments */}
          <Route
            path="/payment"
            element={<Payment />}
          />

          {/* Settings */}
          <Route
            path="/settings"
            element={<Settings />}
          />

        </Route>

        {/* Unknown Routes */}
        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />
<Route path="/add-product" element={<AddProduct />} />
<Route path="/add-farm" element={<AddFarm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;