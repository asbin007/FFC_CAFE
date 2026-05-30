import { useTableOrders, TableOrder } from "../hooks/useTableOrders";
import type { OrderStatus } from "../utils/types";

interface Props {
  tableNumber: number;
}

const STATUS_STEPS: OrderStatus[] = ["Pending", "Preparing", "Completed"];

const STATUS_DOT: Record<OrderStatus, string> = {
  Pending: "bg-gold-400",
  Preparing: "bg-clay-400",
  Completed: "bg-leaf-500",
};

const STATUS_PILL: Record<OrderStatus, string> = {
  Pending: "bg-gold-400/20 text-gold-500",
  Preparing: "bg-clay-100 text-clay-500",
  Completed: "bg-leaf-500/20 text-leaf-600",
};

const Stepper = ({ status }: { status: OrderStatus }) => {
  const currentIdx = STATUS_STEPS.indexOf(status);
  return (
    <div className="flex items-center gap-1 mt-3">
      {STATUS_STEPS.map((step, idx) => (
        <div key={step} className="flex items-center flex-1">
          <div
            className={`w-2.5 h-2.5 rounded-full transition-colors ${
              idx <= currentIdx ? STATUS_DOT[step] : "bg-paper-200"
            }`}
          />
          {idx < STATUS_STEPS.length - 1 && (
            <div
              className={`flex-1 h-0.5 transition-colors ${
                idx < currentIdx ? STATUS_DOT[step] : "bg-paper-200"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
};

const OrderCard = ({ order }: { order: TableOrder }) => (
  <div className="bg-paper-50 border border-paper-200 rounded-2xl p-4 hover:shadow-soft transition-shadow">
    <div className="flex justify-between items-start mb-2">
      <div>
        <p className="text-xs text-ink-500/70">Order #{order.id}</p>
        <p className="text-ink-500 text-xs">
          {new Date(order.createdAt).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>
      <span
        className={`text-xs px-3 py-1 rounded-full font-medium ${STATUS_PILL[order.status]}`}
      >
        {order.status}
      </span>
    </div>

    <div className="space-y-1 mb-1">
      {order.items.map((it) => (
        <p key={it.id} className="text-sm text-ink-700">
          {it.menu.name} <span className="text-ink-500">×{it.quantity}</span>
        </p>
      ))}
    </div>

    <Stepper status={order.status} />
    <p className="text-clay-500 font-bold text-right mt-2 font-display">
      Rs. {order.totalPrice}
    </p>
  </div>
);

const OrderStatusPanel = ({ tableNumber }: Props) => {
  const { orders, loading } = useTableOrders(tableNumber);

  if (loading) return null;
  if (!orders.length) return null;

  const cutoff = Date.now() - 2 * 60 * 60 * 1000;
  const recent = orders.filter((o) => new Date(o.createdAt).getTime() > cutoff);
  if (!recent.length) return null;

  return (
    <div className="bg-paper-100 border border-paper-200 rounded-3xl p-5 mb-10">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-leaf-500 animate-pulse" />
          <h2 className="font-display text-xl text-ink-900">Your Orders</h2>
        </div>
        <span className="text-ink-500/60 text-xs">live</span>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        {recent.map((o) => (
          <OrderCard key={o.id} order={o} />
        ))}
      </div>
    </div>
  );
};

export default OrderStatusPanel;
