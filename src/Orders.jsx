import React, { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";
import { Search, Eye, X as CloseIcon } from "lucide-react";

/* ---------------- Demo Data (every row has dropoff) ---------------- */
const INITIAL_ORDERS = [
  { id: "o-1",  name: "Muhammad Shakeel", email: "shakeel7521951@gmail.com", total: 9809,  status: "Pending",   date: "3/13/2025", pickup: "Bahawalpur", dropoff: "Mailsi" },
  { id: "o-2",  name: "Muhammad Shakeel", email: "shakeel7521951@gmail.com", total: 9809,  status: "Fulfilled", date: "3/13/2025", pickup: "Bahawalpur", dropoff: "Mailsi" },
  { id: "o-3",  name: "Muhammad Shakeel", email: "asadsomoro0311@gmail.com", total: 9809,  status: "Pending",   date: "3/17/2025", pickup: "Bahawalpur", dropoff: "Karachi" },
  { id: "o-4",  name: "Muhammad Shakeel", email: "shakeel7521951@gmail.com", total: 9809,  status: "Pending",   date: "3/20/2025", pickup: "Bahawalpur", dropoff: "Mailsi" },
  { id: "o-5",  name: "Muhammad Shakeel", email: "shakeel7521951@gmail.com", total: 9809,  status: "Pending",   date: "3/20/2025", pickup: "Bahawalpur", dropoff: "Mailsi" },
  { id: "o-6",  name: "Muhammad Shakeel", email: "shakeel7521951@gmail.com", total: 9809,  status: "Cancelled", date: "3/26/2025", pickup: "Lahore",     dropoff: "sdk" },
  { id: "o-7",  name: "kiran",             email: "zainab05458717@gmail.com", total: 400,   status: "Fulfilled", date: "4/4/2025",  pickup: "Mailsi",     dropoff: "Bahawalpur" },
  { id: "o-8",  name: "kiran",             email: "zainab05458717@gmail.com", total: 99000, status: "Pending",   date: "4/7/2025",  pickup: "lahore",     dropoff: "BWP" },
  { id: "o-9",  name: "kiran",             email: "zainab05458717@gmail.com", total: 0,     status: "Pending",   date: "4/7/2025",  pickup: "ll",         dropoff: "kk" },
  { id: "o-10", name: "Zoya",              email: "Usamajoya9@gmail.com",     total: 9809,  status: "Pending",   date: "4/9/2025",  pickup: "bwp",        dropoff: "ict" },
  { id: "o-11", name: "Muhammad Shakeel",  email: "shakeel7521951@gmail.com", total: 9809,  status: "Pending",   date: "4/9/2025",  pickup: "Bahawalpur", dropoff: "Multan" },
  { id: "o-12", name: "Muhammad Shakeel",  email: "shakeel7521951@gmail.com", total: 9809,  status: "Pending",   date: "4/10/2025", pickup: "lahore",     dropoff: "bwp" },
  { id: "o-13", name: "areeba",            email: "areebashar071@gmail.com",  total: 9809,  status: "Pending",   date: "5/15/2025", pickup: "Bahawalpur", dropoff: "Lahore" },
  { id: "o-14", name: "areeba",            email: "aqsazulfiqar528@gmail.com", total: 27,    status: "Pending",   date: "5/16/2025", pickup: "Bahawalpur", dropoff: "Lahore" },
  { id: "o-15", name: "Muhammad Shakeel",  email: "shakeel7521951@gmail.com", total: 5500,  status: "Pending",   date: "6/26/2025", pickup: "Karachi",    dropoff: "Lahore" },
  { id: "o-16", name: "Iqra Amin",         email: "iqramin997@gmail.com",     total: 5500,  status: "Fulfilled", date: "6/26/2025", pickup: "Karachi",    dropoff: "Lahore" },
  { id: "o-17", name: "Muhammad Shakeel",  email: "shakeel7521951@gmail.com", total: 5500,  status: "Pending",   date: "8/4/2025",  pickup: "Bahawalpur", dropoff: "Karachi" },
];

const DAILY_ORDERS = [
  { date: "03/13", orders: 2 }, { date: "03/17", orders: 1 }, { date: "03/20", orders: 2 },
  { date: "03/26", orders: 1 }, { date: "04/04", orders: 1 }, { date: "04/07", orders: 2 },
  { date: "04/09", orders: 2 }, { date: "04/10", orders: 1 }, { date: "05/15", orders: 1 },
  { date: "05/16", orders: 1 }, { date: "06/26", orders: 2 }, { date: "08/04", orders: 1 },
];

/* ---------------- UI helpers ---------------- */
const Card = ({ children, className = "" }) => (
  <div
    className={[
      "rounded-xl border border-blue-300/70 bg-white shadow-sm",
      "transition duration-300 hover:border-blue-500 hover:ring-1 hover:ring-blue-300",
      "hover:shadow-lg hover:shadow-blue-200/70 hover:-translate-y-0.5",
      "motion-reduce:transition-none",
      "overflow-hidden",
      className,
    ].join(" ")}
  >
    {children}
  </div>
);

const pillClass = (status) =>
  status === "Pending"
    ? "bg-amber-100 text-amber-700 border border-amber-300"
    : status === "Cancelled"
    ? "bg-rose-100 text-rose-700 border border-rose-300"
    : "bg-emerald-100 text-emerald-700 border border-emerald-300";

/* Safe m/d/yyyy parser */
const parseMDY = (s) => {
  const [m, d, y] = s.split("/").map((n) => parseInt(n, 10));
  return new Date(y, m - 1, d);
};

/* ---------------- Mobile row (card) ---------------- */
function MobileOrderCard({ o, onView }) {
  return (
    <div className="rounded-lg border border-blue-200 p-4 space-y-2 bg-white">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="font-semibold text-blue-700 truncate">{o.name}</div>
          <div className="text-xs text-gray-500 truncate">{o.email}</div>
        </div>
        <span
          className={`shrink-0 inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold ${pillClass(
            o.status
          )}`}
        >
          {o.status}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
        <div className="text-gray-500">Total</div>
        <div className="font-semibold text-blue-700">${Number(o.total).toFixed(2)}</div>

        <div className="text-gray-500">Date</div>
        <div className="text-gray-700">{o.date}</div>

        <div className="text-gray-500">Pickup</div>
        <div className="text-blue-600">{o.pickup}</div>

        <div className="text-gray-500">Dropoff</div>
        <div className="text-blue-600">{o.dropoff}</div>
      </div>

      <div className="pt-2">
        <button
          type="button"
          onClick={onView}
          className="inline-flex items-center gap-1 rounded-md border border-blue-300/60 px-3 py-1.5 text-blue-600 hover:bg-blue-50 text-sm"
        >
          <Eye size={16} />
          View
        </button>
      </div>
    </div>
  );
}

/* ---------------- Page ---------------- */
export default function Orders() {
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [q, setQ] = useState("");

  // Modal state
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(null);
  const [statusDraft, setStatusDraft] = useState("Pending");

  const metrics = useMemo(() => {
    const total = orders.length;
    const pending = orders.filter((o) => o.status === "Pending").length;
    const completed = orders.filter((o) => o.status === "Fulfilled").length;
    const revenue = orders.reduce((s, o) => s + (Number(o.total) || 0), 0);
    return { total, pending, completed, revenue };
  }, [orders]);

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return orders;
    return orders.filter(
      (o) =>
        o.name.toLowerCase().includes(t) ||
        o.email.toLowerCase().includes(t) ||
        o.status.toLowerCase().includes(t) ||
        o.pickup.toLowerCase().includes(t) ||
        o.dropoff.toLowerCase().includes(t)
    );
  }, [q, orders]);

  /* Keep rows ordered like your mock — by Date ascending */
  const sorted = useMemo(
    () => [...filtered].sort((a, b) => parseMDY(a.date) - parseMDY(b.date)),
    [filtered]
  );

  /* ---------- Modal handlers ---------- */
  const openModal = (o) => {
    setCurrent(o);
    setStatusDraft(o.status);
    setOpen(true);
  };
  const closeModal = () => {
    setOpen(false);
    setCurrent(null);
  };
  const saveModal = () => {
    if (!current) return;
    setOrders((prev) =>
      prev.map((x) => (x.id === current.id ? { ...x, status: statusDraft } : x))
    );
    closeModal();
  };

  return (
    <div className="min-h-screen bg-white p-3 sm:p-6 space-y-6">
      <h1 className="text-xl sm:text-2xl font-semibold text-blue-700">Orders</h1>

      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Card className="p-3 sm:p-4">
          <p className="text-xs sm:text-sm text-gray-500">Total Orders</p>
          <div className="mt-1 sm:mt-2 text-xl sm:text-2xl font-bold text-blue-700">
            {metrics.total}
          </div>
        </Card>
        <Card className="p-3 sm:p-4">
          <p className="text-xs sm:text-sm text-gray-500">Pending Orders</p>
          <div className="mt-1 sm:mt-2 text-xl sm:text-2xl font-bold text-orange-600">
            {metrics.pending}
          </div>
        </Card>
        <Card className="p-3 sm:p-4">
          <p className="text-xs sm:text-sm text-gray-500">Completed Orders</p>
          <div className="mt-1 sm:mt-2 text-xl sm:text-2xl font-bold text-emerald-600">
            {metrics.completed}
          </div>
        </Card>
        <Card className="p-3 sm:p-4">
          <p className="text-xs sm:text-sm text-gray-500">Total Revenue</p>
          <div className="mt-1 sm:mt-2 text-xl sm:text-2xl font-bold text-indigo-600">
            {metrics.revenue.toFixed(2)}
          </div>
        </Card>
      </div>

      {/* Order List */}
      <Card className="p-0">
        {/* Header with search */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-3 sm:px-4 py-3 border-b border-blue-200/60">
          <h3 className="text-blue-700 font-semibold">Order List</h3>
          <label className="relative w-full sm:w-auto sm:max-w-xs">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-blue-500" />
            <input
              type="text"
              placeholder="Search orders..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="w-full rounded-md border border-blue-300/70 bg-white pl-9 pr-3 py-2 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300/70"
            />
          </label>
        </div>

        {/* Mobile: card list */}
        <div className="md:hidden p-3 space-y-3">
          {sorted.length === 0 && (
            <div className="py-8 text-center text-gray-500">No matching orders.</div>
          )}
          {sorted.map((o) => (
            <MobileOrderCard key={o.id} o={o} onView={() => openModal(o)} />
          ))}
        </div>

        {/* Desktop/tablet: table with both scrollbars */}
        <div className="hidden md:block max-h-[500px] overflow-y-auto">
          <div className="overflow-x-auto">
            <table className="min-w-[1250px] w-full text-sm">
              <thead className="bg-white text-blue-700">
                <tr className="grid grid-cols-12 px-4 py-2 border-b border-blue-200/60 text-[11px] sm:text-xs font-semibold tracking-wide">
                  <th className="col-span-2 text-left">Customer Name</th>
                  <th className="col-span-3 text-left">Customer Email</th>
                  <th className="col-span-2 text-left">Total</th>
                  <th className="col-span-1 text-left">Status</th>
                  <th className="col-span-1 text-left">Date</th>
                  <th className="col-span-1 text-left">Pickup Location</th>
                  <th className="col-span-1 text-left pl-4">Dropoff Location</th>
                  <th className="col-span-1 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-blue-100">
                {sorted.map((o) => (
                  <tr
                    key={o.id}
                    className="grid grid-cols-12 items-center px-4 py-3 hover:bg-blue-50/50 transition"
                  >
                    <td className="col-span-2 truncate text-gray-800">{o.name}</td>
                    <td className="col-span-3 truncate text-gray-800">{o.email}</td>
                    <td className="col-span-2 font-semibold text-blue-700">
                      ${Number(o.total).toFixed(2)}
                    </td>
                    <td className="col-span-1">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${pillClass(
                          o.status
                        )}`}
                      >
                        {o.status}
                      </span>
                    </td>
                    <td className="col-span-1 text-gray-700">{o.date}</td>
                    <td className="col-span-1 text-blue-600">{o.pickup}</td>
                    <td className="col-span-1 text-blue-600 pl-4">{o.dropoff}</td>
                    <td className="col-span-1 text-right">
                      <button
                        type="button"
                        className="inline-flex items-center justify-center rounded border border-blue-300/60 p-1 text-blue-600 hover:bg-blue-50"
                        title="View"
                        aria-label="View"
                        onClick={() => openModal(o)}
                      >
                        <Eye size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
                {sorted.length === 0 && (
                  <tr>
                    <td className="px-4 py-8 text-center text-gray-500 col-span-12">
                      No matching orders.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </Card>

      {/* Daily Orders Chart */}
      <Card className="p-4">
        <h3 className="text-blue-700 font-semibold mb-4">Daily Orders</h3>
        <div className="h-56 sm:h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={DAILY_ORDERS}>
              <CartesianGrid stroke="#9CA3AF" strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip formatter={(v) => [`${v}`, "orders"]} />
              <Legend verticalAlign="bottom" align="center" iconType="circle" />
              <Line
                type="monotone"
                dataKey="orders"
                stroke="#8B5CF6"
                strokeWidth={2}
                dot={{ r: 4, stroke: "#8B5CF6", fill: "#fff", strokeWidth: 2 }}
                activeDot={{ r: 5, fill: "#8B5CF6", stroke: "#fff", strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* -------- Modal -------- */}
      {open && current && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-black/40" onClick={closeModal} />
          <div className="relative w-full max-w-lg rounded-xl border border-blue-300/70 bg-white p-5 shadow-lg">
            <div className="mb-2 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-800">Order Details</h2>
              <button
                type="button"
                onClick={closeModal}
                className="rounded p-1 text-rose-500 hover:bg-rose-50"
                aria-label="Close"
              >
                <CloseIcon size={18} />
              </button>
            </div>

            <div className="space-y-1 text-sm">
              <div>
                <span className="font-semibold text-gray-700">Order ID: </span>
                <span className="text-blue-700">{current.id}</span>
              </div>
              <div>
                <span className="font-semibold text-gray-700">Customer: </span>
                {current.name}
              </div>
              <div>
                <span className="font-semibold text-gray-700">Email: </span>
                <span className="text-blue-700">{current.email}</span>
              </div>
              <div>
                <span className="font-semibold text-gray-700">Total Price: </span>$
                {Number(current.total).toFixed(2)}
              </div>
              <div>
                <span className="font-semibold text-gray-700">Status: </span>
                {current.status}
              </div>
              <div>
                <span className="font-semibold text-gray-700">Date: </span>
                {current.date}
              </div>
              <div>
                <span className="font-semibold text-gray-700">Pickup Location: </span>
                {current.pickup}
              </div>
              <div>
                <span className="font-semibold text-gray-700">Dropoff Location: </span>
                {current.dropoff}
              </div>
            </div>

            <div className="mt-4">
              <label className="text-sm font-medium text-gray-700">Update Status:</label>
              <select
                value={statusDraft}
                onChange={(e) => setStatusDraft(e.target.value)}
                className="mt-1 w-full rounded-md border border-blue-300/70 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300/70"
              >
                <option>Pending</option>
                <option>Fulfilled</option>
                <option>Cancelled</option>
              </select>
            </div>

            <div className="mt-5 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={closeModal}
                className="rounded-md border border-gray-300 bg-gray-100 px-4 py-2 text-sm text-gray-700 hover:bg-gray-200"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveModal}
                className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
