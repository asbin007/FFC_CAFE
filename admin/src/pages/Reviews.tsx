import { useEffect, useMemo, useState } from "react";
import API from "../services/api";

interface AdminReview {
  id: number;
  menuId: number;
  rating: number;
  comment: string | null;
  customerName: string | null;
  tableNumber: number | null;
  createdAt: string;
  menu?: { id: number; name: string; image: string };
}

const Stars = ({ value }: { value: number }) => (
  <span className="text-amber-400">
    {Array.from({ length: 5 }).map((_, i) => (i < value ? "★" : "☆")).join("")}
  </span>
);

const Reviews = () => {
  const [reviews, setReviews] = useState<AdminReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterMenu, setFilterMenu] = useState<number | "all">("all");
  const [minRating, setMinRating] = useState<number>(0);

  const load = async () => {
    try {
      const res = await API.get("/reviews");
      setReviews(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id: number) => {
    if (!confirm("Delete this review?")) return;
    await API.delete(`/reviews/${id}`);
    load();
  };

  const menuOptions = useMemo(() => {
    const map = new Map<number, string>();
    reviews.forEach((r) => {
      if (r.menu) map.set(r.menu.id, r.menu.name);
    });
    return Array.from(map.entries());
  }, [reviews]);

  const visible = reviews.filter((r) => {
    if (filterMenu !== "all" && r.menuId !== filterMenu) return false;
    if (r.rating < minRating) return false;
    return true;
  });

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-1">Reviews</h1>
      <p className="text-slate-400 mb-6">
        Customer feedback on menu items · {reviews.length} total
      </p>

      <div className="flex flex-wrap gap-3 mb-6">
        <select
          value={filterMenu}
          onChange={(e) =>
            setFilterMenu(e.target.value === "all" ? "all" : Number(e.target.value))
          }
          className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm"
        >
          <option value="all">All menu items</option>
          {menuOptions.map(([id, name]) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
        <select
          value={minRating}
          onChange={(e) => setMinRating(Number(e.target.value))}
          className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm"
        >
          <option value={0}>All ratings</option>
          <option value={5}>5 stars only</option>
          <option value={4}>4 stars and up</option>
          <option value={3}>3 stars and up</option>
          <option value={2}>2 stars and up</option>
          <option value={1}>1 star and up</option>
        </select>
      </div>

      {loading ? (
        <p className="text-slate-400">Loading...</p>
      ) : visible.length === 0 ? (
        <p className="text-slate-400">No reviews match.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {visible.map((r) => (
            <div
              key={r.id}
              className="bg-slate-900 border border-slate-800 rounded-xl p-5"
            >
              <div className="flex gap-4 mb-3">
                {r.menu?.image && (
                  <img
                    src={r.menu.image}
                    alt={r.menu.name}
                    className="w-14 h-14 rounded-lg object-cover"
                  />
                )}
                <div className="flex-1">
                  <p className="font-semibold">{r.menu?.name ?? `Menu #${r.menuId}`}</p>
                  <Stars value={r.rating} />
                </div>
                <button
                  onClick={() => remove(r.id)}
                  className="text-xs text-red-400 hover:text-red-300"
                >
                  Delete
                </button>
              </div>

              {r.comment && (
                <p className="text-slate-300 text-sm mb-3 leading-relaxed border-l-2 border-amber-500/40 pl-3 italic">
                  "{r.comment}"
                </p>
              )}

              <div className="flex justify-between items-center text-xs text-slate-500">
                <span>
                  {r.customerName || "Anonymous"}
                  {r.tableNumber && ` · Table ${r.tableNumber}`}
                </span>
                <span>{new Date(r.createdAt).toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Reviews;
