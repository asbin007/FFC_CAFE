import { useEffect, useState } from "react";
import API from "../services/api";
import type { TableRequest } from "../utils/types";

const TableRequests = () => {
  const [requests, setRequests] = useState<TableRequest[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await API.get("/table-request");
      setRequests(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    const interval = setInterval(load, 8000);
    return () => clearInterval(interval);
  }, []);

  const markComplete = async (id: number) => {
    await API.patch(`/table-request/${id}`, { status: "Completed" });
    load();
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-1">Table Requests</h1>
      <p className="text-slate-400 mb-8">Quick service requests from tables</p>

      {loading ? (
        <p className="text-slate-400">Loading...</p>
      ) : requests.length === 0 ? (
        <p className="text-slate-400">No requests right now.</p>
      ) : (
        <div className="space-y-3">
          {requests.map((r) => (
            <div
              key={r.id}
              className="flex items-center justify-between bg-slate-900 border border-slate-800 rounded-xl p-5"
            >
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-xl font-bold">Table {r.tableNumber}</span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full border ${
                      r.status === "Pending"
                        ? "border-yellow-500/40 text-yellow-400 bg-yellow-500/10"
                        : "border-green-500/40 text-green-400 bg-green-500/10"
                    }`}
                  >
                    {r.status}
                  </span>
                </div>
                <p className="text-amber-400">{r.requestType}</p>
                <p className="text-xs text-slate-500 mt-1">
                  {new Date(r.createdAt).toLocaleString()}
                </p>
              </div>
              {r.status === "Pending" && (
                <button
                  onClick={() => markComplete(r.id)}
                  className="bg-green-500 hover:bg-green-600 text-slate-900 font-semibold px-4 py-2 rounded-lg text-sm"
                >
                  Mark Done
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TableRequests;
