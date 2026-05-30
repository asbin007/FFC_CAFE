import { NavLink, useLocation } from "react-router-dom";
import { Home, UtensilsCrossed, Heart, CalendarDays, User } from "lucide-react";
import { useFavorites } from "../context/FavoritesContext";

const tabs = [
  { to: "/", icon: Home, label: "Home", end: true },
  { to: "/menu", icon: UtensilsCrossed, label: "Menu" },
  { to: "/favorites", icon: Heart, label: "Favorites" },
  { to: "/reservation", icon: CalendarDays, label: "Reserve" },
  { to: "/about", icon: User, label: "About" },
];

const MobileNav = () => {
  const location = useLocation();
  const { favorites } = useFavorites();

  // Hide on table order pages
  if (location.pathname.startsWith("/table/")) return null;

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-paper-50/95 backdrop-blur-md border-t border-paper-200 safe-area-pb"
      aria-label="Mobile navigation"
    >
      <div className="flex items-center justify-around py-2">
        {tabs.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.end}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors relative ${
                isActive ? "text-clay-500" : "text-ink-500"
              }`
            }
          >
            <tab.icon className="w-5 h-5" />
            <span className="text-[10px] font-medium">{tab.label}</span>
            {tab.label === "Favorites" && favorites.length > 0 && (
              <span className="absolute -top-0.5 right-1 w-4 h-4 bg-clay-500 text-paper-50 text-[9px] rounded-full flex items-center justify-center font-bold">
                {favorites.length}
              </span>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default MobileNav;
