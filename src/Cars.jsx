import React, { useMemo, useState, useEffect } from "react";
import {
  LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import {
  Car, TrendingUp, AlertTriangle, DollarSign, Search,
  Edit3, Trash2, Plus, X as CloseIcon,
} from "lucide-react";

/* ---------- Demo data ---------- */
const SALES_TREND = [
  { month: "Jan", sales: 3800 },
  { month: "Feb", sales: 2600 },
  { month: "Mar", sales: 4700 },
  { month: "Apr", sales: 4200 },
  { month: "May", sales: 5600 },
  { month: "Jun", sales: 5200 },
];

const PIE_DATA = [
  { name: "Honda City", value: 20 },
  { name: "Honda Civic", value: 20 },
  { name: "Prado", value: 20 },
  { name: "Lamborghini", value: 20 },
  { name: "Bugatti", value: 20 },
];
const PIE_COLORS = ["#6366F1", "#A78BFA", "#F472B6", "#34D399", "#F59E0B"];

const INITIAL_CARS = [
  { id: 1, name: "Honda City",   category: "car", price: 6500,  passengers: 5, doors: 4, img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=60" },
  { id: 2, name: "Honda Civic",  category: "car", price: 9000,  passengers: 5, doors: 4, img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900&q=60" },
  { id: 3, name: "Prado",        category: "car", price: 15000, passengers: 7, doors: 5, img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=900&q=60" },
  { id: 4, name: "Lamborghini",  category: "car", price: 2000,  passengers: 4, doors: 2, img: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=900&q=60" },
  { id: 5, name: "Bugatti",      category: "car", price: 1500,  passengers: 4, doors: 2, img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=900&q=60" },
];

const currency = (n) =>
  new Intl.NumberFormat(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

/* ---------- UI ---------- */
const Card = ({ children, className = "" }) => (
  <div
    className={[
      "rounded-xl border border-blue-300/70 bg-white shadow-sm",
      "transition-all duration-300 motion-reduce:transition-none",
      "hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-200/60 hover:border-blue-400",
      className,
    ].join(" ")}
  >
    {children}
  </div>
);

/* ---------- responsive helper for pie ---------- */
function useIsSmall(breakpoint = 480) {
  const [small, setSmall] = useState(
    () => typeof window !== "undefined" && window.innerWidth < breakpoint
  );
  useEffect(() => {
    const mq = window.matchMedia(`(max-width:${breakpoint}px)`);
    const onChange = (e) => setSmall(e.matches);
    mq.addEventListener ? mq.addEventListener("change", onChange) : mq.addListener(onChange);
    setSmall(mq.matches);
    return () =>
      mq.removeEventListener ? mq.removeEventListener("change", onChange) : mq.removeListener(onChange);
  }, [breakpoint]);
  return small;
}

const RAD = Math.PI / 180;
const renderOuterLabel = ({ cx, cy, midAngle, outerRadius, name, percent }) => {
  const r = outerRadius + 18;
  const x = cx + r * Math.cos(-midAngle * RAD);
  const y = cy + r * Math.sin(-midAngle * RAD);
  const anchor = x > cx ? "start" : "end";
  const pct = Math.round((percent || 0) * 100);
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" className="fill-blue-700 text-xs font-medium">
      {name} {pct}%
    </text>
  );
};

/* ======================= Cars Page ======================= */
export default function Cars() {
  const [cars, setCars] = useState(INITIAL_CARS);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("add");
  const [form, setForm] = useState({
    id: null, name: "", category: "car", price: "", passengers: "", doors: "", img: "", file: null, previewUrl: "",
  });

  const isSmall = useIsSmall(480);

  const metrics = useMemo(() => {
    const totalCars = cars.length;
    const totalRevenue = cars.reduce((s, c) => s + c.price, 0);
    return { totalCars, topSelling: 0, lowStock: 0, totalRevenue };
  }, [cars]);

  const filteredCars = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return cars;
    return cars.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        String(c.passengers).includes(q) ||
        String(c.price).includes(q)
    );
  }, [query, cars]);

  const resetForm = () =>
    setForm({ id: null, name: "", category: "car", price: "", passengers: "", doors: "", img: "", file: null, previewUrl: "" });

  const onAddClick = () => { setMode("add"); resetForm(); setOpen(true); };
  const onEditClick = (car) => {
    setMode("edit");
    setForm({
      id: car.id,
      name: car.name,
      category: car.category,
      price: String(car.price),
      passengers: String(car.passengers ?? ""),
      doors: String(car.doors ?? ""),
      img: car.img || "",
      file: null,
      previewUrl: "",
    });
    setOpen(true);
  };
  const onDeleteClick = (car) =>
    window.confirm(`Delete "${car.name}"?`) && setCars((p) => p.filter((c) => c.id !== car.id));

  const onFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return setForm((f) => ({ ...f, file: null, previewUrl: "" }));
    const url = URL.createObjectURL(file);
    setForm((f) => ({ ...f, file, previewUrl: url }));
  };

  const closeModal = () => { form.previewUrl && URL.revokeObjectURL(form.previewUrl); setOpen(false); };

  const submitDisabled =
    !form.name.trim() ||
    !form.category.trim() ||
    isNaN(Number(form.price)) ||
    Number(form.price) <= 0;

  const onSubmit = (e) => {
    e.preventDefault();
    if (submitDisabled) return;
    const sanitized = {
      id: mode === "edit" && form.id != null ? form.id : Date.now(),
      name: form.name.trim(),
      category: form.category.trim().toLowerCase(),
      price: Number(form.price),
      passengers: form.passengers ? Number(form.passengers) : undefined,
      doors: form.doors ? Number(form.doors) : undefined,
      img: form.previewUrl || form.img || "",
    };
    setCars((prev) =>
      mode === "add" ? [...prev, sanitized] : prev.map((c) => (c.id === sanitized.id ? { ...c, ...sanitized } : c))
    );
    closeModal();
  };

  return (
    <div className="min-h-screen bg-white pb-6 sm:pb-10">
      {/* Header */}
      <div className="px-4 sm:px-6 pt-4">
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-800">Cars</h1>
        <div className="h-px bg-gradient-to-r from-blue-300/60 to-transparent mt-3" />
      </div>

      <div className="p-4 sm:p-6 space-y-6 max-w-screen-2xl mx-auto">
        {/* Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <Card className="p-3 sm:p-4">
            <div className="flex items-center gap-2 text-gray-700"><Car size={18} className="text-blue-600"/> <span>Total Cars</span></div>
            <div className="mt-1 text-xl font-bold">{metrics.totalCars}</div>
          </Card>
          <Card className="p-3 sm:p-4">
            <div className="flex items-center gap-2 text-gray-700"><TrendingUp size={18} className="text-amber-600"/> <span>Top Selling</span></div>
            <div className="mt-1 text-xl font-bold">{metrics.topSelling}</div>
          </Card>
          <Card className="p-3 sm:p-4">
            <div className="flex items-center gap-2 text-gray-700"><AlertTriangle size={18} className="text-yellow-600"/> <span>Low Stock</span></div>
            <div className="mt-1 text-xl font-bold">{metrics.lowStock}</div>
          </Card>
          <Card className="p-3 sm:p-4">
            <div className="flex items-center gap-2 text-gray-700"><DollarSign size={18} className="text-rose-600"/> <span>Total Revenue</span></div>
            <div className="mt-1 text-xl font-bold">{currency(metrics.totalRevenue)}</div>
          </Card>
        </div>

        {/* Add + Search (stack on mobile) */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <button
            onClick={onAddClick}
            className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-md border border-blue-400 bg-blue-100 px-3 py-2 text-blue-700 transition-colors hover:bg-blue-200 hover:-translate-y-0.5"
          >
            <Plus size={16}/> Add New Service
          </button>

          <label className="relative sm:ml-auto w-full sm:w-72">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-blue-600" />
            <input
              value={query}
              onChange={(e)=>setQuery(e.target.value)}
              placeholder="Search cars..."
              className="w-full rounded-md border border-blue-300/70 bg-white pl-8 pr-3 py-2 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300/70"
            />
          </label>
        </div>

        {/* ===== Cars List ===== */}
        <Card className="p-0">
          {/* Desktop Table (≥ sm) */}
          <div className="hidden sm:block px-5 pb-5">
            <div className="pt-4 flex items-center justify-between">
              <h3 className="text-base font-semibold text-gray-800">Cars List</h3>
            </div>

            <div className="mt-3 rounded-xl border border-blue-300/60 overflow-hidden">
              <table className="w-full text-[13px] sm:text-sm">
                <thead>
                  <tr className="bg-white text-[11px] uppercase tracking-wide text-blue-700">
                    <th className="px-4 py-3 text-left">Name</th>
                    <th className="px-4 py-3 text-left">Category</th>
                    <th className="px-4 py-3 text-left">Price(KM)</th>
                    <th className="px-4 py-3 text-left">Passengers</th>
                    <th className="px-4 py-3 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCars.map((car, i) => (
                    <tr
                      key={car.id}
                      className={[
                        "group transition-colors",
                        i !== filteredCars.length - 1 ? "border-b border-blue-200/60" : "",
                        "hover:bg-blue-50/50"
                      ].join(" ")}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <img src={car.img} alt="" className="h-7 w-9 rounded object-cover ring-1 ring-blue-200/60" />
                          <button
                            onClick={()=>onEditClick(car)}
                            className="text-blue-700 hover:text-blue-800 font-medium transition-colors truncate"
                            title={car.name}
                          >
                            {car.name}
                          </button>
                        </div>
                      </td>
                      <td className="px-4 py-3">{car.category}</td>
                      <td className="px-4 py-3">{currency(car.price)}</td>
                      <td className="px-4 py-3">{car.passengers ?? "-"}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <button onClick={()=>onEditClick(car)} className="text-blue-600 hover:text-blue-800 transition" title="Edit">
                            <Edit3 size={16} />
                          </button>
                          <button onClick={()=>onDeleteClick(car)} className="text-rose-600 hover:text-rose-700 transition" title="Delete">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredCars.length === 0 && (
                    <tr>
                      <td className="px-4 py-8 text-center text-gray-500" colSpan={5}>
                        No cars match your search.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Cards (< sm) — stacked, no cramped side-by-side */}
          <div className="sm:hidden p-4 space-y-3">
            <h3 className="text-[15px] font-semibold text-gray-800">Cars List</h3>

            {filteredCars.map((car) => (
              <div
                key={car.id}
                className="rounded-xl border border-blue-300/60 p-3 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-200/50"
              >
                <img
                  src={car.img}
                  alt=""
                  className="w-full h-40 rounded-lg object-cover ring-1 ring-blue-200/60"
                />

                <div className="mt-3 flex items-start justify-between gap-3">
                  <button
                    onClick={()=>onEditClick(car)}
                    className="text-[15px] font-semibold text-blue-700 hover:text-blue-800 transition-colors truncate"
                    title={car.name}
                  >
                    {car.name}
                  </button>
                  <span className="text-xs text-gray-500 flex-shrink-0">{car.category}</span>
                </div>

                <div className="mt-1 text-sm text-gray-700">
                  {currency(car.price)} · {car.passengers ?? "-"} pax
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    onClick={()=>onEditClick(car)}
                    className="inline-flex items-center justify-center gap-1 rounded-md border border-blue-300 px-3 py-2 text-[13px] text-blue-700 hover:bg-blue-50"
                  >
                    <Edit3 size={14}/> Edit
                  </button>
                  <button
                    onClick={()=>onDeleteClick(car)}
                    className="inline-flex items-center justify-center gap-1 rounded-md border border-rose-300 px-3 py-2 text-[13px] text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 size={14}/> Delete
                  </button>
                </div>
              </div>
            ))}

            {filteredCars.length === 0 && (
              <div className="text-center text-sm text-gray-500 py-6">No cars match your search.</div>
            )}
          </div>
        </Card>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card className="p-3">
            <h3 className="font-semibold mb-2">Sales Trend</h3>
            <div className="h-[260px] sm:h-[300px] md:h-[340px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={SALES_TREND} margin={{ top: 8, right: 12, left: 0, bottom: 8 }}>
                  <CartesianGrid strokeDasharray="3 3"/>
                  <XAxis dataKey="month" tickMargin={6}/>
                  <YAxis width={36}/>
                  <Tooltip />
                  <Line type="monotone" dataKey="sales" stroke="#6366F1" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }}/>
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="p-3">
            <h3 className="font-semibold mb-2">Cars Distribution</h3>
            <div className="h-[260px] sm:h-[300px] md:h-[340px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={PIE_DATA}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={isSmall ? 70 : 90}
                    labelLine={false}
                    label={isSmall ? false : renderOuterLabel}
                  >
                    {PIE_DATA.map((entry, i) => (
                      <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" align="center" wrapperStyle={{ fontSize: isSmall ? 10 : 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-3">
          <div className="absolute inset-0 bg-black/40" onClick={closeModal}/>
          <div className="relative w-full max-w-md bg-white p-4 rounded-md border border-blue-300/70 shadow-lg">
            <div className="flex justify-between mb-3">
              <h2 className="font-semibold">{mode==="add"?"Add Service":"Edit Service"}</h2>
              <button onClick={closeModal} className="text-rose-600 hover:opacity-80 transition">
                <CloseIcon size={18}/>
              </button>
            </div>
            <form onSubmit={onSubmit} className="space-y-3">
              <input
                className="w-full border border-blue-300/70 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-300/70"
                placeholder="Name"
                value={form.name}
                onChange={(e)=>setForm({...form,name:e.target.value})}
              />
              <input
                className="w-full border border-blue-300/70 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-300/70"
                placeholder="Category"
                value={form.category}
                onChange={(e)=>setForm({...form,category:e.target.value})}
              />
              <input
                type="number"
                className="w-full border border-blue-300/70 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-300/70"
                placeholder="Price"
                value={form.price}
                onChange={(e)=>setForm({...form,price:e.target.value})}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="number"
                  className="w-full border border-blue-300/70 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-300/70"
                  placeholder="Passengers"
                  value={form.passengers}
                  onChange={(e)=>setForm({...form,passengers:e.target.value})}
                />
                <input
                  type="number"
                  className="w-full border border-blue-300/70 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-300/70"
                  placeholder="Doors"
                  value={form.doors}
                  onChange={(e)=>setForm({...form,doors:e.target.value})}
                />
              </div>

              <div className="flex items-center gap-2">
                <input type="file" accept="image/*" onChange={onFileChange} className="text-sm" />
                {form.previewUrl && <img src={form.previewUrl} alt="" className="h-10 w-16 object-cover rounded border" />}
              </div>

              <div className="flex gap-2 justify-end pt-1">
                <button type="button" onClick={closeModal} className="px-3 py-1 border rounded hover:bg-gray-50 transition">Cancel</button>
                <button
                  type="submit"
                  disabled={submitDisabled}
                  className={`px-3 py-1 rounded text-white transition ${submitDisabled ? "bg-blue-300" : "bg-blue-600 hover:bg-blue-700"}`}
                >
                  {mode==="add"?"Add":"Update"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
