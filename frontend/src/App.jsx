import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminLayout from "./layouts/AdminLayout";

import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import FarmsProducts from "./pages/FarmsProducts";
import Payment from "./pages/Payment";
import Settings from "./pages/Settings";
import MyOrders from "./pages/Orders/MyOrders";
import OrderHistory from "./pages/Orders/OrderHistory";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AdminLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/orders/my-orders" element={<MyOrders />} />
          <Route path="/orders/history" element={<OrderHistory />} />
          <Route path="/farms-products" element={<FarmsProducts />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;