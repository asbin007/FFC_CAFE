import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ShoppingBag, Menu as MenuIcon, X, Coffee } from "lucide-react";
import { useCart } from "../context/CartContext";
import OpenBadge from "./OpenBadge";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/menu", label: "Menu" },
  { to: "/gallery", label: "Gallery" },
  { to: "/reviews", label: "Reviews" },
  { to: "/reservation", label: "Reserve" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const { totalItems } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative text-[13px] font-medium tracking-wide transition-colors ${
      isActive ? "text-clay-500" : "text-ink-700 hover:text-clay-500"
    } after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-clay-500 after:transition-all ${
      isActive ? "after:w-full" : "after:w-0 hover:after:w-full"
    }`;

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "backdrop-blur-md bg-paper-50/85 border-b border-paper-200 shadow-soft"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl 2xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-3 md:py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-clay-500 flex items-center justify-center text-paper-50 group-hover:rotate-12 transition-transform">
              <Coffee className="w-4 h-4 md:w-5 md:h-5" />
            </div>
            <div className="leading-none">
              <p className="font-display text-xl md:text-2xl font-bold text-ink-900">FFC</p>
              <p className="text-[9px] md:text-[10px] uppercase tracking-[0.25em] md:tracking-[0.3em] text-clay-500">
                Foods & Fun Center
              </p>
            </div>
          </Link>

          {/* Desktop nav — visible from md (768px) */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8 xl:gap-10">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
            <OpenBadge />
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            <Link
              to="/cart"
              className="relative bg-ink-700 hover:bg-ink-900 transition-colors text-paper-50 px-3 py-2 md:px-5 md:py-2.5 rounded-full text-xs md:text-sm font-medium flex items-center gap-1.5 md:gap-2 shadow-soft"
            >
              <ShoppingBag className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span className="hidden sm:inline">Cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-clay-500 text-paper-50 text-[9px] md:text-[10px] w-4 h-4 md:w-5 md:h-5 rounded-full flex items-center justify-center font-bold ring-2 ring-paper-50">
                  {totalItems}
                </span>
              )}
            </Link>

            <button
              className="md:hidden text-ink-700 p-2"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {open ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer — visible below md */}
      {open && (
        <div className="md:hidden fixed inset-0 z-30 bg-paper-50/98 backdrop-blur-sm pt-20 px-6 animate-fade-in overflow-y-auto">
          <div className="flex flex-col gap-1">
            {links.map((l, i) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `text-2xl sm:text-3xl font-display py-3 sm:py-4 border-b border-paper-200 transition-all animate-fade-up ${
                    isActive ? "text-clay-500" : "text-ink-700"
                  }`
                }
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {l.label}
              </NavLink>
            ))}
            <div className="mt-8 space-y-2">
              <OpenBadge />
              <p className="text-clay-500 text-xs uppercase tracking-[0.3em] mt-4">
                नमस्ते · Welcome
              </p>
              <p className="text-ink-500 text-sm">Foods & Fun Center (FFC), Bhaktapur</p>
              <p className="text-ink-500 text-sm">+977 980-000-0000</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
