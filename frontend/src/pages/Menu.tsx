import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useMenu } from "../hooks/useMenu";
import MenuCard from "../components/MenuCard";
import MenuCardSkeleton from "../components/MenuCardSkeleton";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import WhatsAppButton from "../components/WhatsAppButton";
import StaggerGrid, { staggerItem } from "../components/StaggerGrid";
import type { MenuCategory, MenuItem } from "../utils/types";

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

const CATEGORY_ICONS: Record<string, string> = {
  All: "🍽️",
  Thenduk: "🍜",
  Thukpa: "🥣",
  Sadeko: "🥗",
  Chilly: "🌶️",
  Choila: "🔥",
  Sekuwa: "🍢",
  Wings: "🍗",
  Pizza: "🍕",
  Sandwich: "🥪",
  Chopsuey: "🥡",
};

const Menu = () => {
  const { menu, loading, error } = useMenu();
  const [searchParams] = useSearchParams();
  const [active, setActive] = useState<"All" | MenuCategory>("All");
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState<number>(500);
  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc" | "name">("default");

  // Read ?category= and ?search= from URL on mount
  useEffect(() => {
    const cat = searchParams.get("category") as MenuCategory | null;
    const q = searchParams.get("search");
    if (cat && CATEGORIES.includes(cat)) setActive(cat);
    if (q) setSearch(q);
  }, [searchParams]);

  // Count per category — only show chips that actually have items
  const categoryCounts = useMemo(() => {
    const map = new Map<string, number>();
    menu.forEach((m) => map.set(m.category, (map.get(m.category) ?? 0) + 1));
    return map;
  }, [menu]);

  const visibleCategories = useMemo(
    () => CATEGORIES.filter((c) => c === "All" || (categoryCounts.get(c) ?? 0) > 0),
    [categoryCounts]
  );

  const highestPrice = useMemo(
    () => Math.max(...menu.map((m) => m.price), 500),
    [menu]
  );

  const filtered = useMemo(() => {
    let list = active === "All" ? menu : menu.filter((m) => m.category === active);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.description.toLowerCase().includes(q)
      );
    }
    list = list.filter((m) => m.price <= maxPrice);

    // Sort
    if (sortBy === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    else if (sortBy === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }, [menu, active, search, maxPrice, sortBy]);

  // When showing All, group items by category
  const grouped = useMemo(() => {
    if (active !== "All" || search.trim() || maxPrice < highestPrice || sortBy !== "default") return null;
    const groups = new Map<MenuCategory, MenuItem[]>();
    menu.forEach((item) => {
      const arr = groups.get(item.category) ?? [];
      arr.push(item);
      groups.set(item.category, arr);
    });
    return groups;
  }, [menu, active, search, maxPrice, highestPrice, sortBy]);

  return (
    <div className="py-16 min-h-screen">
      <Container>
        <SectionHeading
          eyebrow="Our Menu"
          title="Taste the craft"
          subtitle="From single-origin pours to wood-fired bites — made fresh, served warm."
        />

        {/* WhatsApp order CTA */}
        <div className="text-center mb-10">
          <WhatsAppButton message="Hi FFC! I'd like to order from your menu." />
          <p className="text-ink-500 text-xs mt-2">
            Or scan a table QR to order directly from your seat
          </p>
        </div>

        {/* Sticky filter bar — compact on mobile */}
        <div className="sticky top-14 md:top-16 z-20 -mx-4 sm:-mx-6 lg:-mx-8 px-3 sm:px-6 lg:px-8 py-3 bg-paper-50/90 backdrop-blur-md mb-6 border-b border-paper-200">
          {/* Search */}
          <div className="max-w-md mx-auto mb-3">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-500/60 w-4 h-4" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search menu..."
                className="w-full bg-paper-50 border border-paper-200 focus:border-clay-400 rounded-full pl-10 pr-4 py-2.5 text-ink-900 placeholder-ink-500/50 outline-none transition-colors text-sm"
              />
            </div>
          </div>

          {/* Categories — horizontal scroll on mobile, wrap on desktop */}
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-3 px-3 sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center scrollbar-hide">
            {visibleCategories.map((cat) => {
              const count = cat === "All" ? menu.length : categoryCounts.get(cat) ?? 0;
              return (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all active:scale-95 flex items-center gap-1 whitespace-nowrap flex-shrink-0 ${
                    active === cat
                      ? "bg-ink-900 text-paper-50 shadow-soft"
                      : "bg-paper-50 text-ink-700 border border-paper-200"
                  }`}
                >
                  <span className="hidden sm:inline">{CATEGORY_ICONS[cat]}</span>
                  {cat}
                  <span
                    className={`text-[9px] font-bold px-1 rounded-full ${
                      active === cat
                        ? "bg-clay-500 text-paper-50"
                        : "bg-paper-200 text-ink-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Budget + Sort — single compact row */}
          <div className="flex items-center justify-between gap-3 mt-2 text-xs">
            <div className="flex items-center gap-1.5 flex-1 min-w-0">
              <span className="text-ink-500 whitespace-nowrap">≤ Rs.{maxPrice}</span>
              <input
                type="range"
                min={50}
                max={highestPrice}
                step={10}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="flex-1 min-w-[60px] accent-clay-500 h-1"
                aria-label="Maximum price filter"
              />
            </div>
            <div className="flex items-center gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="bg-paper-50 border border-paper-200 rounded-lg px-2 py-1 text-[11px] text-ink-700 outline-none"
                aria-label="Sort"
              >
                <option value="default">Default</option>
                <option value="price-asc">Price ↑</option>
                <option value="price-desc">Price ↓</option>
                <option value="name">A-Z</option>
              </select>
              <span className="text-ink-500">{filtered.length} items</span>
            </div>
          </div>
        </div>

        {error && <p className="text-center text-clay-500 py-10">{error}</p>}

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <MenuCardSkeleton key={i} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4 opacity-40">🍽️</div>
            <p className="text-ink-500 text-lg">
              {search
                ? `No items match "${search}"`
                : "No items in this category yet."}
            </p>
          </div>
        ) : grouped ? (
          // Grouped view — Showing all categories
          <div className="space-y-16">
            {Array.from(grouped.entries()).map(([category, items]) => (
              <div key={category}>
                <div className="flex items-baseline gap-3 mb-6">
                  <h3 className="font-display text-3xl text-ink-900">
                    {CATEGORY_ICONS[category]} {category}
                  </h3>
                  <span className="text-ink-500 text-sm">{items.length} items</span>
                </div>
                <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
                  {items.map((item) => (
                    <motion.div key={item.id} variants={staggerItem}>
                      <MenuCard item={item} />
                    </motion.div>
                  ))}
                </StaggerGrid>
              </div>
            ))}
          </div>
        ) : (
          // Filtered view — single category or search
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
            {filtered.map((item) => (
              <motion.div key={item.id} variants={staggerItem}>
                <MenuCard item={item} />
              </motion.div>
            ))}
          </StaggerGrid>
        )}
      </Container>
    </div>
  );
};

export default Menu;
