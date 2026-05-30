import { useEffect, useRef, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import API from "../services/api";

interface Table {
  id: number;
  number: number;
  name: string | null;
  capacity: number;
  isActive: boolean;
}

const DEFAULT_CUSTOMER_URL =
  (import.meta.env.VITE_CUSTOMER_URL as string) || "http://localhost:5173";

const Tables = () => {
  const [tables, setTables] = useState<Table[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ number: "", name: "", capacity: 4 });
  const [baseUrl, setBaseUrl] = useState(DEFAULT_CUSTOMER_URL);

  const load = async () => {
    try {
      const res = await API.get("/tables");
      setTables(res.data.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const addTable = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await API.post("/tables", {
        number: Number(form.number),
        name: form.name || null,
        capacity: form.capacity,
      });
      setForm({ number: "", name: "", capacity: 4 });
      load();
    } catch (err: any) {
      alert(err?.response?.data?.message ?? "Failed to add table");
    }
  };

  const toggleActive = async (t: Table) => {
    await API.patch(`/tables/${t.id}`, { isActive: !t.isActive });
    load();
  };

  const remove = async (id: number) => {
    if (!confirm("Delete this table?")) return;
    await API.delete(`/tables/${id}`);
    load();
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-1">Tables & QR Codes</h1>
      <p className="text-slate-400 mb-6">
        Add a table, then print its QR code and stick it on the table.
      </p>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 mb-6">
        <label className="text-xs text-slate-400 uppercase tracking-widest block mb-1">
          Customer site URL (used in QR codes)
        </label>
        <input
          value={baseUrl}
          onChange={(e) => setBaseUrl(e.target.value)}
          className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm"
        />
        <p className="text-xs text-slate-500 mt-1">
          Each QR will encode <code className="text-amber-400">{baseUrl}/table/&lt;n&gt;</code>
        </p>
      </div>

      <form
        onSubmit={addTable}
        className="bg-slate-900 border border-slate-800 rounded-xl p-5 mb-8 grid sm:grid-cols-4 gap-3 items-end"
      >
        <div>
          <label className="text-xs text-slate-400 block mb-1">Number</label>
          <input
            required
            type="number"
            min={1}
            value={form.number}
            onChange={(e) => setForm({ ...form, number: e.target.value })}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="text-xs text-slate-400 block mb-1">Name (optional)</label>
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Window 1"
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="text-xs text-slate-400 block mb-1">Capacity</label>
          <input
            type="number"
            min={1}
            value={form.capacity}
            onChange={(e) => setForm({ ...form, capacity: Number(e.target.value) })}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold rounded-lg px-4 py-2 text-sm"
        >
          Add Table
        </button>
      </form>

      {loading ? (
        <p className="text-slate-400">Loading...</p>
      ) : tables.length === 0 ? (
        <p className="text-slate-400">No tables yet. Add one above.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tables.map((t) => (
            <TableCard
              key={t.id}
              table={t}
              baseUrl={baseUrl}
              onToggle={() => toggleActive(t)}
              onDelete={() => remove(t.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

interface CardProps {
  table: Table;
  baseUrl: string;
  onToggle: () => void;
  onDelete: () => void;
}

const TableCard = ({ table, baseUrl, onToggle, onDelete }: CardProps) => {
  const url = `${baseUrl.replace(/\/$/, "")}/table/${table.number}`;
  const cardRef = useRef<HTMLDivElement>(null);

  const printQR = () => {
    const node = cardRef.current?.querySelector("canvas") as HTMLCanvasElement | null;
    if (!node) return;
    const dataUrl = node.toDataURL("image/png");
    const w = window.open("", "_blank", "width=400,height=600");
    if (!w) return;
    w.document.write(`
      <html><head><title>Table ${table.number} QR</title>
      <style>
        body { font-family: system-ui, sans-serif; text-align: center; padding: 40px; }
        h1 { font-size: 32px; margin: 0; }
        p { color: #666; margin: 4px 0 24px; }
        img { width: 280px; height: 280px; }
        small { color: #999; display: block; margin-top: 16px; word-break: break-all; }
      </style>
      </head><body>
        <h1>FFC Cafe</h1>
        <p>Scan to order at Table ${table.number}${table.name ? ` (${table.name})` : ""}</p>
        <img src="${dataUrl}" />
        <small>${url}</small>
        <script>window.onload = () => window.print();</script>
      </body></html>
    `);
    w.document.close();
  };

  return (
    <div
      ref={cardRef}
      className={`bg-slate-900 border rounded-xl p-5 ${
        table.isActive ? "border-slate-800" : "border-slate-800 opacity-60"
      }`}
    >
      <div className="flex justify-between items-start mb-3">
        <div>
          <p className="text-xs text-slate-400">Table</p>
          <h3 className="text-3xl font-bold">{table.number}</h3>
          {table.name && <p className="text-sm text-slate-400">{table.name}</p>}
          <p className="text-xs text-slate-500">Seats {table.capacity}</p>
        </div>
        <span
          className={`text-xs px-2 py-1 rounded-full ${
            table.isActive
              ? "bg-green-500/20 text-green-400"
              : "bg-slate-700 text-slate-400"
          }`}
        >
          {table.isActive ? "Active" : "Inactive"}
        </span>
      </div>

      <div className="bg-white p-3 rounded-lg flex justify-center mb-3">
        <QRCodeCanvas value={url} size={160} level="M" />
      </div>

      <p className="text-xs text-slate-500 break-all mb-3">{url}</p>

      <div className="flex gap-2">
        <button
          onClick={printQR}
          className="flex-1 text-xs py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold"
        >
          Print QR
        </button>
        <button
          onClick={onToggle}
          className="flex-1 text-xs py-2 rounded-lg bg-slate-800 hover:bg-slate-700"
        >
          {table.isActive ? "Disable" : "Enable"}
        </button>
        <button
          onClick={onDelete}
          className="text-xs py-2 px-3 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default Tables;
