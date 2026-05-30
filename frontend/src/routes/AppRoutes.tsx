import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import Menu from "../pages/Menu";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Cart from "../pages/Cart";
import TableOrder from "../pages/TableOrder";
import OrderSuccess from "../pages/OrderSuccess";
import Reservation from "../pages/Reservation";
import Gallery from "../pages/Gallery";
import NotFound from "../pages/NotFound";
import MenuItemPage from "../pages/MenuItemPage";
import Reviews from "../pages/Reviews";
import Events from "../pages/Events";
import Favorites from "../pages/Favorites";

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/menu/:id" element={<MenuItemPage />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/events" element={<Events />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/reservation" element={<Reservation />} />
        <Route path="/table/:tableNumber" element={<TableOrder />} />
        <Route path="/table/:tableNumber/success" element={<OrderSuccess />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
