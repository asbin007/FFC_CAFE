import { useEffect, useState } from "react";
import API from "../services/api";
import type { MenuItem, MenuCategory } from "../utils/types";

const CATEGORIES: MenuCategory[] = [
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
  "Hot Beverages",
  "Cold Beverages",
  "Desserts",
  "Snacks",
  "Coffee",
  "Burger",
  "Drinks",
];

const empty = {
  name: "",
  description: "",
  price: 0,
  image: "",
  category: "Thenduk" as MenuCategory,
  available: true,
};

const MenuManagement = () => {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [form, setForm] = useState({ ...empty });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const res = await API.get("/menu");
    setMenu(res.data.data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await API.put(`/menu/${editingId}`, form);
      } else {
        await API.post("/menu", form);
      }
      setForm({ ...empty });
      setEditingId(null);
      load();
    } catch (err) {
      alert("Save failed");
    }
  };

  const editItem = (item: MenuItem) => {
    setForm({
      name: item.name,
      description: item.description,
      price: item.price,
      image: item.image,
      category: item.category,
      available: item.available,
    });
    setEditingId(item.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteItem = async (id: number) => {
    if (!confirm("Delete this item?")) return;
    await API.delete(`/menu/${id}`);
    load();
  };

  const cancelEdit = () => {
    setForm({ ...empty });
    setEditingId(null);
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-1">Menu Management</h1>
      <p className="text-slate-400 mb-8">Add, edit, and remove menu items</p>

      <form
        onSubmit={submit}
        className="bg-slate-900 border border-slate-800 rounded-xl p-6 mb-10 grid md:grid-cols-2 gap-4"
      >
        <h2 className="md:col-span-2 text-xl font-semibold">
          {editingId ? "Edit Item" : "Add New Item"}
        </h2>

        <input
          required
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-sm"
        />
        <input
          required
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
          className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-sm"
        />
        <input
          required
          placeholder="Image URL"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
          className="md:col-span-2 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-sm"
        />
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value as MenuCategory })}
          className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-sm"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.available}
            onChange={(e) => setForm({ ...form, available: e.target.checked })}
          />
          Available
        </label>
        <textarea
          required
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="md:col-span-2 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-sm"
          rows={3}
        />

        <div className="md:col-span-2 flex gap-3">
          <button
            type="submit"
            className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold px-6 py-2.5 rounded-lg"
          >
            {editingId ? "Update" : "Add"} Item
          </button>
          {editingId && (
            <button
              type="button"
              onClick={cancelEdit}
              className="bg-slate-700 hover:bg-slate-600 px-6 py-2.5 rounded-lg"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {loading ? (
        <p className="text-slate-400">Loading...</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {menu.map((item) => (
            <div
              key={item.id}
              className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden"
            >
              <img src={item.image} alt={item.name} className="w-full h-40 object-cover" />
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold">{item.name}</h3>
                  <span className="text-amber-400 font-bold">Rs. {item.price}</span>
                </div>
                <p className="text-xs text-slate-400 mb-1">{item.category}</p>
                <p className="text-sm text-slate-400 line-clamp-2 mb-3">
                  {item.description}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => editItem(item)}
                    className="flex-1 bg-slate-800 hover:bg-slate-700 text-sm py-2 rounded-lg"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteItem(item.id)}
                    className="flex-1 bg-red-500/20 hover:bg-red-500/30 text-red-400 text-sm py-2 rounded-lg"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MenuManagement;
