import { Link, useLocation } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

const HIDDEN_PATHS = ["/cart", "/table/", "/reservation"];

const FloatingCartPill = () => {
  const { totalItems, totalPrice } = useCart();
  const location = useLocation();

  // Hide if cart is empty
  if (totalItems === 0) return null;

  // Hide on the cart page itself, table-order page (already has its own), and during checkout
  if (HIDDEN_PATHS.some((p) => location.pathname.startsWith(p))) return null;

  return (
    <Link
      to="/cart"
      aria-label={`View cart, ${totalItems} item${totalItems > 1 ? "s" : ""}`}
      className="fixed bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:w-auto z-30 bg-ink-900 hover:bg-clay-500 text-paper-50 font-medium px-5 py-3.5 rounded-full shadow-soft-lg flex items-center justify-between sm:justify-center gap-4 transition-all active:scale-95 animate-fade-up focus:outline-none focus:ring-2 focus:ring-clay-400 focus:ring-offset-2 focus:ring-offset-paper-50"
    >
      <span className="flex items-center gap-3">
        <span className="relative">
          <ShoppingBag className="w-5 h-5" />
          <span className="absolute -top-2 -right-2 bg-clay-500 text-paper-50 text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold ring-2 ring-ink-900">
            {totalItems}
          </span>
        </span>
        <span className="hidden sm:inline">View Cart</span>
        <span className="sm:hidden">Cart</span>
      </span>
      <span className="text-clay-400 font-display font-bold">
        Rs. {totalPrice.toFixed(0)}
      </span>
    </Link>
  );
};

export default FloatingCartPill;
