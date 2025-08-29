// src/components/CarsWidget.jsx
import React from "react";
import { Link } from "react-router-dom";
import {
  LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { Car, TrendingUp, AlertTriangle, DollarSign } from "lucide-react";
import { metrics, initialCars, salesTrend, pieData, PIE_COLORS } from "../data/carsData";

const Card = ({ children, className = "" }) => (
  <div className={`rounded-xl border border-blue-300/60 bg-white shadow-sm shadow-blue-200/60 transition duration-300 hover:shadow-md hover:shadow-blue-300/60 ${className}`}>
    {children}
  </div>
);

function CarsWidget() {
  const totalCars = Array.isArray(initialCars) ? initialCars.length : 0;
  const hasSales = Array.isArray(salesTrend) && salesTrend.length > 0;
  const hasPie = Array.isArray(pieData) && pieData.length > 0;

  return (
    <div className="space-y-6">
      {/* Header / action */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800">Cars</h2>
        <Link
          to="/cars"
          className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700"
          aria-label="Open Cars page"
        >
          Manage cars →
        </Link>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-md border border-blue-300/60 p-2 text-blue-600"><Car size={18} /></div>
            <div className="text-sm text-gray-500">Total Cars</div>
          </div>
          <div className="mt-2 text-2xl font-bold text-indigo-600">{totalCars}</div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-md border border-blue-300/60 p-2 text-amber-600"><TrendingUp size={18} /></div>
            <div className="text-sm text-gray-500">Top Selling</div>
          </div>
          <div className="mt-2 text-2xl font-bold text-indigo-600">{metrics.topSelling}</div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-md border border-blue-300/60 p-2 text-yellow-500"><AlertTriangle size={18} /></div>
            <div className="text-sm text-gray-500">Low Stock</div>
          </div>
          <div className="mt-2 text-2xl font-bold text-indigo-600">{metrics.lowStock}</div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-md border border-blue-300/60 p-2 text-rose-600"><DollarSign size={18} /></div>
            <div className="text-sm text-gray-500">Total Revenue</div>
          </div>
          <div className="mt-2 text-2xl font-bold text-indigo-600">
            ${metrics.totalRevenue.toLocaleString()}
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-4">
          <h3 className="text-gray-700 font-medium mb-4">Sales Overview</h3>
          <div className="h-64">
            {hasSales ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={salesTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="sales" stroke="#4F46E5" />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-sm text-gray-500">
                No sales data
              </div>
            )}
          </div>
        </Card>

        <Card className="p-4">
          <h3 className="text-gray-700 font-medium mb-4">Cars Distribution</h3>
          <div className="h-64">
            {hasPie ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={90} label>
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-sm text-gray-500">
                No distribution data
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

export default CarsWidget;
