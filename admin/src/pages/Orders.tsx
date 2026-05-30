import { useEffect, useState } from "react";
import API from "../services/api";
import type { Order, OrderStatus } from "../utils/types";

const STATUS_COLORS: Record<OrderStatus, string> = {
  Pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  Preparing: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Completed: "bg-green-500/20 text-green-400 border-green-500/30",
};

const Orders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await API.get("/orders");
      setOrders(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    const interval = setInterval(load, 10000);
    return () => clearInterval(interval);
  }, []);

  const updateStatus = async (id: number, status: OrderStatus) => {
    try {
      await API.patch(`/orders/${id}`, { status });
      load();
    } catch (err) {
      alert("Failed to update");
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-1">Orders</h1>
      <p className="text-slate-400 mb-8">Live incoming orders from tables</p>

      {loading ? (
        <p className="text-slate-400">Loading...</p>
      ) : orders.length === 0 ? (
        <p className="text-slate-400">No orders yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-slate-900 border border-slate-800 rounded-xl p-5"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="text-xs text-slate-400">Order #{order.id}</p>
                  <h3 className="text-2xl font-bold">Table {order.tableNumber}</h3>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs border ${STATUS_COLORS[order.status]}`}
                >
                  {order.status}
                </span>
              </div>

              <p className="text-xs text-slate-500 mb-3">
                {new Date(order.createdAt).toLocaleString()}
              </p>

              <div className="space-y-2 mb-4">
                {order.items?.map((it) => (
                  <div
                    key={it.id}
                    className="flex justify-between text-sm border-b border-slate-800 pb-1"
                  >
                    <span>
                      {it.menu?.name}{" "}
                      <span className="text-slate-500">x{it.quantity}</span>
                    </span>
                    <span className="text-slate-400">
                      Rs. {(it.menu?.price ?? 0) * it.quantity}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center mb-4">
                <span className="text-slate-400 text-sm">Total</span>
                <span className="text-amber-400 font-bold text-lg">
                  Rs. {order.totalPrice}
                </span>
              </div>

              <div className="flex gap-2">
                {(["Pending", "Preparing", "Completed"] as OrderStatus[]).map((s) => (
                  <button
                    key={s}
                    onClick={() => updateStatus(order.id, s)}
                    className={`flex-1 text-xs py-2 rounded-lg transition-colors ${
                      order.status === s
                        ? "bg-amber-500 text-slate-900 font-semibold"
                        : "bg-slate-800 hover:bg-slate-700 text-slate-300"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
