import React, { useEffect, useState } from "react";
import {
  LineChart, Line, PieChart, Pie, Cell, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";
import { DollarSign, ShoppingCart, TrendingUp, Activity } from "lucide-react";

/* ---------------- Demo data ---------------- */
const lineData = [
  { name: "Jul", sales: 4000 }, { name: "Aug", sales: 3800 },
  { name: "Sep", sales: 5000 }, { name: "Oct", sales: 4600 },
  { name: "Nov", sales: 6200 }, { name: "Dec", sales: 7500 },
  { name: "Jan", sales: 6100 }, { name: "Feb", sales: 5900 },
  { name: "Mar", sales: 6700 }, { name: "Apr", sales: 6300 },
  { name: "May", sales: 7100 }, { name: "Jun", sales: 7700 },
];

const pieData = [
  { name: "Sedan", value: 35 },
  { name: "SUV", value: 26 },
  { name: "Truck", value: 17 },
  { name: "Convertible", value: 9 },
  { name: "Others", value: 13 },
];

const barData = [
  { day: "Mon", sales: 1000 },
  { day: "Tue", sales: 1200 },
  { day: "Wed", sales: 900 },
  { day: "Thu", sales: 1100 },
  { day: "Fri", sales: 1300 },
  { day: "Sat", sales: 1600 },
  { day: "Sun", sales: 1400 },
];

const COLORS = ["#8B5CF6", "#34D399", "#FBBF24", "#F97316", "#3B82F6"];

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

/* Small-screen detector to toggle pie labels */
function useIsSmUp() {
  const [isSmUp, setIsSmUp] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 640px)");
    const update = () => setIsSmUp(mq.matches);
    update();
    mq.addEventListener ? mq.addEventListener("change", update) : mq.addListener(update);
    return () => {
      mq.removeEventListener ? mq.removeEventListener("change", update) : mq.removeListener(update);
    };
  }, []);
  return isSmUp;
}

/* ---------------- Page ---------------- */
export default function Sales() {
  const isSmUp = useIsSmUp();
  const RAD = Math.PI / 180;

  const pieLabel = ({ cx, cy, midAngle, outerRadius, percent, index, name }) => {
    const r = outerRadius + 18;
    const x = cx + r * Math.cos(-midAngle * RAD);
    const y = cy + r * Math.sin(-midAngle * RAD);
    const anchor = x > cx ? "start" : "end";
    const pct = Math.round((percent || 0) * 100);
    return (
      <text
        x={x}
        y={y}
        textAnchor={anchor}
        dominantBaseline="central"
        className="text-xs sm:text-sm font-medium"
        fill={COLORS[index % COLORS.length]}
      >
        {name} {pct}%
      </text>
    );
  };

  return (
    <div className="min-h-screen bg-white p-3 sm:p-6 space-y-6">
      <h1 className="text-xl sm:text-2xl font-semibold text-blue-700">Sales Dashboard</h1>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Card className="p-4 flex flex-col items-start">
          <div className="flex items-center gap-2 text-blue-600">
            <DollarSign size={16} />
            <span className="text-sm font-medium">Total Revenue</span>
          </div>
          <div className="mt-2 text-xl sm:text-2xl font-bold text-blue-700">$1,234,567</div>
        </Card>

        <Card className="p-4 flex flex-col items-start">
          <div className="flex items-center gap-2 text-emerald-600">
            <ShoppingCart size={16} />
            <span className="text-sm font-medium">Avg. Order Value</span>
          </div>
          <div className="mt-2 text-xl sm:text-2xl font-bold text-blue-700">$78.90</div>
        </Card>

        <Card className="p-4 flex flex-col items-start">
          <div className="flex items-center gap-2 text-amber-600">
            <Activity size={16} />
            <span className="text-sm font-medium">Conversion Rate</span>
          </div>
          <div className="mt-2 text-xl sm:text-2xl font-bold text-blue-700">3.45%</div>
        </Card>

        <Card className="p-4 flex flex-col items-start">
          <div className="flex items-center gap-2 text-rose-600">
            <TrendingUp size={16} />
            <span className="text-sm font-medium">Sales Growth</span>
          </div>
          <div className="mt-2 text-xl sm:text-2xl font-bold text-blue-700">12.3%</div>
        </Card>
      </div>

      {/* Sales Overview */}
      <Card className="p-4">
        <h3 className="text-blue-700 font-semibold mb-4">Sales Overview</h3>
        <div className="h-56 sm:h-72 md:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={lineData} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
              <CartesianGrid stroke="#9CA3AF" strokeDasharray="2 6" />
              <XAxis dataKey="name" tickMargin={8} axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip formatter={(value) => [`${value}`, "sales"]} labelStyle={{ fontWeight: 600 }} />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#4F46E5"
                strokeWidth={3}
                dot={{ r: 5, fill: "#4F46E5", stroke: "#fff", strokeWidth: 2 }}
                activeDot={{ r: 6, fill: "#4F46E5", stroke: "#fff", strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Sales by Category + Daily Sales Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales by Category */}
        <Card className="p-4">
          <h3 className="text-blue-700 font-semibold mb-4">Sales by Category</h3>
          <div className="h-56 sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={isSmUp ? 100 : 70}
                  stroke="#fff"
                  strokeWidth={2}
                  labelLine={false}
                  label={isSmUp ? pieLabel : false}
                >
                  {pieData.map((entry, i) => (
                    <Cell key={entry.name} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend
                  verticalAlign="bottom"
                  align="center"
                  wrapperStyle={{ paddingTop: 8 }}
                  formatter={(value, _entry, i) => (
                    <span style={{ color: COLORS[i % COLORS.length] }}>{value}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Daily Sales Trend */}
        <Card className="p-4">
          <h3 className="text-blue-700 font-semibold mb-4">Daily Sales Trend</h3>
          <div className="h-56 sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
                <CartesianGrid stroke="#9CA3AF" strokeDasharray="2 6" />
                <XAxis dataKey="day" tickMargin={8} axisLine={false} tickLine={false} />
                <YAxis
                  domain={[0, 1600]}
                  ticks={[0, 400, 800, 1200, 1600]}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip formatter={(value) => [`${value}`, "sales"]} />
                <Bar dataKey="sales" fill="#10B981" barSize={32} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
