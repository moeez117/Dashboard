import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import {
  LineChart, Line, PieChart, Pie, Cell, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";

import Cars from "./Cars";
import Users from "./Users";
import Sales from "./Sales";
import Orders from "./Orders";
import Blogs from "./Blogs";
import Sidebar from "./Sidebar";

/* ---------------- Demo data ---------------- */
const salesData = [
  { name: "Jul", sales: 4000 }, { name: "Aug", sales: 3800 },
  { name: "Sep", sales: 5000 }, { name: "Oct", sales: 6100 },
  { name: "Nov", sales: 7500 }, { name: "Dec", sales: 6700 },
  { name: "Jan", sales: 6200 }, { name: "Feb", sales: 5900 },
  { name: "Mar", sales: 6900 }, { name: "Apr", sales: 6300 },
  { name: "May", sales: 7100 }, { name: "Jun", sales: 7700 },
];

const pieData = [
  { name: "Honda City", value: 20 },
  { name: "Honda Civic", value: 20 },
  { name: "Prado", value: 20 },
  { name: "Lamborghini", value: 20 },
  { name: "Bugatti", value: 20 },
];

const barData = [
  { channel: "Website", value: 45000 },
  { channel: "Mobile App", value: 35000 },
];

const COLORS = ["#4F46E5", "#8B5CF6", "#EC4899", "#10B981", "#F59E0B"];

/* ---------------- UI helpers ---------------- */
const Card = ({ children, className = "" }) => (
  <div
    className={[
      "rounded-xl border border-blue-300/70 bg-white shadow-sm",
      "transition duration-300 hover:border-blue-500 hover:ring-1 hover:ring-blue-300",
      "hover:shadow-lg hover:shadow-blue-200/70 hover:-translate-y-0.5",
      "motion-reduce:transition-none",
      className,
    ].join(" ")}
  >
    {children}
  </div>
);

/* media hook for simple breakpoints */
function useIsSmUp() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(min-width: 640px)");
    const upd = () => setOk(m.matches);
    upd();
    m.addEventListener ? m.addEventListener("change", upd) : m.addListener(upd);
    return () =>
      m.removeEventListener ? m.removeEventListener("change", upd) : m.removeListener(upd);
  }, []);
  return ok;
}

/* ---------------- Page content ---------------- */
function OverviewContent() {
  const isSmUp = useIsSmUp();
  const RAD = Math.PI / 180;

  // Keep labels off on phones to avoid clutter
  const renderOuterLabel = ({ cx, cy, midAngle, outerRadius, percent, index, payload }) => {
    if (!isSmUp) return null;
    const r = outerRadius + 22;
    const x = cx + r * Math.cos(-midAngle * RAD);
    const y = cy + r * Math.sin(-midAngle * RAD);
    const anchor = x > cx ? "start" : "end";
    const pct = Math.round((percent || 0) * 100);
    const color = COLORS[index % COLORS.length];
    return (
      <text
        x={x}
        y={y}
        textAnchor={anchor}
        dominantBaseline="central"
        style={{ fill: color }}
        className="text-xs sm:text-sm font-medium"
      >
        {payload.name} {pct}%
      </text>
    );
  };

  const ColoredLegend = (props) => {
    const payload = props?.payload || [];
    return (
      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
        {payload.map((item) => (
          <div key={item.value} className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-sm" style={{ backgroundColor: item.color }} />
            <span className="text-sm font-medium" style={{ color: item.color }}>
              {item.value}
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <>
      <h1 className="text-xl sm:text-2xl font-bold text-gray-700 mb-4 sm:mb-6" id="overview-title">
        Overview
      </h1>

      {/* Top Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-4 sm:mb-6">
        {[
          { label: "Total Sales", value: "$12,345" },
          { label: "Total Users", value: "20" },
          { label: "Total Services", value: "5" },
          { label: "Total Orders", value: "17" },
        ].map((c) => (
          <Card key={c.label} className="p-4">
            <p className="text-gray-500">{c.label}</p>
            <h2 className="text-lg sm:text-xl font-bold text-indigo-600">{c.value}</h2>
          </Card>
        ))}
      </div>

      {/* Sales Overview + Cars Distribution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Sales Overview */}
        <Card className="p-4">
          <h3 className="text-blue-700 font-semibold mb-4">Sales Overview</h3>
          <div className="h-56 sm:h-72 md:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesData} margin={{ top: 6, right: 16, bottom: 0, left: 0 }}>
                <CartesianGrid stroke="#9CA3AF" strokeDasharray="2 6" />
                <XAxis dataKey="name" tickMargin={8} axisLine={{ stroke: "#6B7280", strokeWidth: 1 }} tickLine={false} />
                <YAxis
                  domain={[0, 8000]}
                  ticks={[0, 2000, 4000, 6000, 8000]}
                  tickFormatter={(v) => String(v)}
                  axisLine={{ stroke: "#6B7280", strokeWidth: 1 }}
                  tickLine={false}
                />
                <Tooltip />
                <Line type="monotone" dataKey="sales" stroke="#6366F1" strokeWidth={3.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Cars Distribution */}
        <Card className="p-4">
          <h3 className="text-blue-700 font-semibold mb-4">Cars Distribution</h3>
          <div className="h-56 sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={isSmUp ? 90 : 64}
                  stroke="#FFFFFF"
                  strokeWidth={2}
                  labelLine={false}
                  label={renderOuterLabel}
                >
                  {pieData.map((entry, i) => (
                    <Cell key={entry.name} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" align="center" content={<ColoredLegend />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Sales by Channel */}
      <Card className="p-4">
        <h3 className="text-blue-700 font-semibold mb-4">Sales by Channel</h3>
        <div className="h-64 sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} barCategoryGap="8%" barGap={2}>
              <CartesianGrid stroke="#9CA3AF" strokeDasharray="2 6" />
              <XAxis dataKey="channel" tickMargin={10} axisLine={false} tickLine={false} />
              <YAxis
                domain={[0, 60000]}
                ticks={[0, 15000, 30000, 45000, 60000]}
                tickFormatter={(v) => String(v)}
                width={48}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip />
              <Legend
                verticalAlign="bottom"
                align="center"
                iconType="circle"
                iconSize={10}
                wrapperStyle={{ color: "#2563EB", fontWeight: 600 }}
              />
              {/* barSize smaller on phones for fit */}
              <Bar dataKey="value" barSize={isSmUp ? 200 : 64} fill="#2563EB">
                <Cell fill="#6366F1" />
                <Cell fill="#8B5CF6" />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </>
  );
}

/* ---------------- Dashboard with nested routes ---------------- */
export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      {/* Main content */}
      <main className="flex-1 p-3 sm:p-6" role="main">
        <Routes>
          <Route index element={<OverviewContent />} />
          <Route path="cars" element={<Cars />} />
          <Route path="users" element={<Users />} />
          <Route path="sales" element={<Sales />} />
          <Route path="orders" element={<Orders />} />
          <Route path="blogs/*" element={<Blogs />} />
          <Route path="*" element={<Navigate to="." replace />} />
        </Routes>
      </main>
    </div>
  );
}
``