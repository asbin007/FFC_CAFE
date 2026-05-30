import { NavLink, Outlet } from "react-router-dom";

const links = [
  { to: "/", label: "Orders", icon: "🧾" },
  { to: "/reservations", label: "Reservations", icon: "📅" },
  { to: "/menu", label: "Menu Management", icon: "🍔" },
  { to: "/tables", label: "Tables & QR", icon: "📱" },
  { to: "/reviews", label: "Reviews", icon: "⭐" },
  { to: "/requests", label: "Table Requests", icon: "🔔" },
];

const AdminLayout = () => {
  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">
        <div className="px-6 py-6 border-b border-slate-800">
          <h1 className="text-xl font-bold">
            FFC <span className="text-amber-500">Admin</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">Cafe Dashboard</p>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-colors ${
                  isActive
                    ? "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                    : "text-slate-300 hover:bg-slate-800"
                }`
              }
            >
              <span>{l.icon}</span>
              {l.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
