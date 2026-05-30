import { useEffect, useState } from "react";
import API from "../services/api";

type ReservationStatus = "Pending" | "Confirmed" | "Cancelled" | "Completed";

interface Reservation {
  id: number;
  name: string;
  phone: string;
  email: string | null;
  guests: number;
  date: string;
  time: string;
  tableNumber: number | null;
  notes: string | null;
  status: ReservationStatus;
  createdAt: string;
}

const STATUS_STYLES: Record<ReservationStatus, string> = {
  Pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  Confirmed: "bg-green-500/20 text-green-400 border-green-500/30",
  Cancelled: "bg-red-500/20 text-red-400 border-red-500/30",
  Completed: "bg-blue-500/20 text-blue-400 border-blue-500/30",
};

const todayISO = () => new Date().toISOString().slice(0, 10);

const Reservations = () => {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "today" | "upcoming">("all");
  const [statusFilter, setStatusFilter] = useState<"all" | ReservationStatus>("all");

  const load = async () => {
    try {
      const res = await API.get("/reservations");
      setReservations(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    const t = setInterval(load, 15000);
    return () => clearInterval(t);
  }, []);

  const update = async (id: number, body: Partial<Reservation>) => {
    try {
      await API.patch(`/reservations/${id}`, body);
      load();
    } catch {
      alert("Failed to update");
    }
  };

  const remove = async (id: number) => {
    if (!confirm("Delete this reservation?")) return;
    await API.delete(`/reservations/${id}`);
    load();
  };

  const today = todayISO();
  const visible = reservations.filter((r) => {
    if (filter === "today" && r.date !== today) return false;
    if (filter === "upcoming" && r.date < today) return false;
    if (statusFilter !== "all" && r.status !== statusFilter) return false;
    return true;
  });

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-1">Reservations</h1>
      <p className="text-slate-400 mb-6">
        Incoming bookings · auto-refreshes every 15s
      </p>

      <div className="flex flex-wrap gap-4 mb-6">
        <div className="flex gap-2">
          {(["all", "today", "upcoming"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 text-sm rounded-lg capitalize transition-colors ${
                filter === f
                  ? "bg-amber-500 text-slate-900 font-semibold"
                  : "bg-slate-800 hover:bg-slate-700"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
          className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-sm"
        >
          <option value="all">All statuses</option>
          <option value="Pending">Pending</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Cancelled">Cancelled</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {loading ? (
        <p className="text-slate-400">Loading...</p>
      ) : visible.length === 0 ? (
        <p className="text-slate-400">No reservations match your filter.</p>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {visible.map((r) => (
            <div
              key={r.id}
              className="bg-slate-900 border border-slate-800 rounded-xl p-5"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="text-xs text-slate-400">#{r.id}</p>
                  <h3 className="text-xl font-bold">{r.name}</h3>
                  <p className="text-sm text-slate-400">{r.phone}</p>
                  {r.email && <p className="text-xs text-slate-500">{r.email}</p>}
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs border ${STATUS_STYLES[r.status]}`}
                >
                  {r.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-sm mb-4 bg-slate-950 rounded-lg p-3">
                <div>
                  <p className="text-slate-500 text-xs">Date</p>
                  <p className="text-slate-200 font-medium">{r.date}</p>
                </div>
                <div>
                  <p className="text-slate-500 text-xs">Time</p>
                  <p className="text-slate-200 font-medium">{r.time}</p>
                </div>
                <div>
                  <p className="text-slate-500 text-xs">Guests</p>
                  <p className="text-slate-200 font-medium">{r.guests}</p>
                </div>
                <div>
                  <p className="text-slate-500 text-xs">Table</p>
                  <p className="text-slate-200 font-medium">{r.tableNumber ?? "—"}</p>
                </div>
              </div>

              {r.notes && (
                <p className="text-sm text-slate-400 italic mb-3 border-l-2 border-amber-500 pl-3">
                  "{r.notes}"
                </p>
              )}

              <div className="flex flex-wrap gap-2">
                {r.status === "Pending" && (
                  <>
                    <button
                      onClick={() => update(r.id, { status: "Confirmed" })}
                      className="flex-1 text-xs py-2 rounded-lg bg-green-500/20 hover:bg-green-500/30 text-green-400"
                    >
                      Confirm
                    </button>
                    <button
                      onClick={() => update(r.id, { status: "Cancelled" })}
                      className="flex-1 text-xs py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400"
                    >
                      Cancel
                    </button>
                  </>
                )}
                {r.status === "Confirmed" && (
                  <button
                    onClick={() => update(r.id, { status: "Completed" })}
                    className="flex-1 text-xs py-2 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-400"
                  >
                    Mark Completed
                  </button>
                )}
                <button
                  onClick={() => remove(r.id)}
                  className="text-xs py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Reservations;
