import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ShoppingBag, Bell, Droplet, Receipt, Search } from "lucide-react";
import { useMenu } from "../hooks/useMenu";
import { useCart } from "../context/CartContext";
import MenuCard from "../components/MenuCard";
import MenuCardSkeleton from "../components/MenuCardSkeleton";
import OrderStatusPanel from "../components/OrderStatusPanel";
import Container from "../components/ui/Container";
import { sendTableRequest } from "../services/orderService";
import { useToast } from "../context/ToastContext";
import type { MenuCategory } from "../utils/types";

const CATEGORIES: ("All" | MenuCategory)[] = [
  "All",
  "Thenduk",
  "Thukpa",
  "Sadeko",
  "Chilly",
  "Choila",
  "Sekuwa",
  "Wings",
  "Pizza",
  "Sandwich",
  "Chopsuey",
];

const QUICK_ACTIONS = [
  { label: "Call Waiter", icon: Bell },
  { label: "Need Water", icon: Droplet },
  { label: "Get Bill", icon: Receipt },
];

const TableOrder = () => {
  const { tableNumber } = useParams<{ tableNumber: string }>();
  const navigate = useNavigate();
  const { menu, loading } = useMenu();
  const { totalItems } = useCart();
  const { toast } = useToast();
  const [active, setActive] = useState<"All" | MenuCategory>("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (tableNumber) localStorage.setItem("tableNumber", tableNumber);
  }, [tableNumber]);

  const filtered = (active === "All" ? menu : menu.filter((m) => m.category === active))
    .filter((m) => {
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q);
    });

  const handleQuickRequest = async (type: string) => {
    if (!tableNumber) return;
    try {
      await sendTableRequest(Number(tableNumber), type);
      toast(`"${type}" sent to staff`);
    } catch {
      toast("Failed to send request", "error");
    }
  };

  return (
    <div className="pb-32">
      <Container>
        {/* Header */}
        <div className="text-center py-12">
          <div className="flex items-center gap-3 mb-3 justify-center">
            <span className="h-px w-8 bg-clay-400" />
            <p className="text-clay-500 uppercase tracking-[0.3em] text-xs font-medium">
              नमस्ते · Welcome
            </p>
            <span className="h-px w-8 bg-clay-400" />
          </div>
          <h1 className="font-display text-5xl sm:text-6xl text-ink-900">
            Table <span className="text-clay-500">#{tableNumber}</span>
          </h1>
          <p className="text-ink-500 mt-3">
            Browse, tap, order. We'll handle the rest.
          </p>
        </div>

        {/* Quick actions */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {QUICK_ACTIONS.map((q) => (
            <button
              key={q.label}
              onClick={() => handleQuickRequest(q.label)}
              className="bg-paper-50 hover:bg-paper-100 border border-paper-200 hover:border-clay-200 text-ink-700 px-5 py-2.5 rounded-full text-sm font-medium flex items-center gap-2 transition-all active:scale-95 shadow-soft"
            >
              <q.icon className="w-4 h-4 text-clay-500" />
              {q.label}
            </button>
          ))}
        </div>

        {tableNumber && <OrderStatusPanel tableNumber={Number(tableNumber)} />}

        {/* Sticky filter */}
        <div className="sticky top-20 z-20 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-4 bg-paper-50/85 backdrop-blur-md mb-8 border-y border-paper-200">
          <div className="max-w-md mx-auto mb-3">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-500/60 w-4 h-4" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search menu..."
                className="w-full bg-paper-50 border border-paper-200 focus:border-clay-400 rounded-full pl-11 pr-5 py-2.5 text-ink-900 placeholder-ink-500/50 outline-none transition-colors text-sm"
              />
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all active:scale-95 ${
                  active === cat
                    ? "bg-ink-900 text-paper-50"
                    : "bg-paper-50 text-ink-700 border border-paper-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <MenuCardSkeleton key={i} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-ink-500">No items match.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </Container>

      {/* Sticky bottom CTA — visible only when cart has items */}
      {totalItems > 0 && (
        <button
          onClick={() => navigate("/cart")}
          className="fixed bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:w-auto bg-ink-900 hover:bg-clay-500 text-paper-50 font-medium px-6 py-4 rounded-full shadow-soft-lg flex items-center justify-center gap-3 transition-all active:scale-95 z-30"
        >
          <ShoppingBag className="w-5 h-5" />
          <span>View Cart</span>
          <span className="bg-clay-500 px-3 py-0.5 rounded-full text-sm font-bold">
            {totalItems}
          </span>
        </button>
      )}
    </div>
  );
};

export default TableOrder;
