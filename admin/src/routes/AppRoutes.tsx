import { Routes, Route } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout";
import Orders from "../pages/Orders";
import MenuManagement from "../pages/MenuManagement";
import TableRequests from "../pages/TableRequests";
import Reservations from "../pages/Reservations";
import Reviews from "../pages/Reviews";
import Tables from "../pages/Tables";

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route path="/" element={<Orders />} />
        <Route path="/reservations" element={<Reservations />} />
        <Route path="/menu" element={<MenuManagement />} />
        <Route path="/tables" element={<Tables />} />
        <Route path="/requests" element={<TableRequests />} />
        <Route path="/reviews" element={<Reviews />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
