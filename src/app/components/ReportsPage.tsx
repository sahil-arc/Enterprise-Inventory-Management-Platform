import { useState } from "react";
import { Download, Filter, Calendar, TrendingUp, TrendingDown } from "lucide-react";
import { BarChart, Bar, LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const salesByMonth = [
  { month: "Jan", sales: 42000, purchases: 28000, profit: 14000 },
  { month: "Feb", sales: 38000, purchases: 25000, profit: 13000 },
  { month: "Mar", sales: 52000, purchases: 34000, profit: 18000 },
  { month: "Apr", sales: 61000, purchases: 38000, profit: 23000 },
  { month: "May", sales: 55000, purchases: 36000, profit: 19000 },
  { month: "Jun", sales: 68000, purchases: 42000, profit: 26000 },
];

const topCategories = [
  { category: "Electronics", sales: 125000, orders: 458 },
  { category: "Components", sales: 98000, orders: 387 },
  { category: "Tools", sales: 76000, orders: 312 },
  { category: "Kits", sales: 54000, orders: 189 },
  { category: "Packages", sales: 43000, orders: 156 },
];

const warehousePerformance = [
  { warehouse: "Main Warehouse", orders: 1245, fulfillmentRate: 98.5, avgTime: 2.3 },
  { warehouse: "South Warehouse", orders: 892, fulfillmentRate: 96.2, avgTime: 2.8 },
  { warehouse: "North Warehouse", orders: 654, fulfillmentRate: 97.8, avgTime: 2.5 },
];

const customerSegments = [
  { segment: "Premium", customers: 145, revenue: 285000, avgOrder: 1965 },
  { segment: "Regular", customers: 432, revenue: 178000, avgOrder: 412 },
  { segment: "New", customers: 287, revenue: 89000, avgOrder: 310 },
];

const inventoryTurnover = [
  { month: "Jan", turnover: 4.2 },
  { month: "Feb", turnover: 3.8 },
  { month: "Mar", turnover: 5.1 },
  { month: "Apr", turnover: 5.6 },
  { month: "May", turnover: 4.9 },
  { month: "Jun", turnover: 6.2 },
];

export function ReportsPage() {
  const [dateRange, setDateRange] = useState("last-6-months");
  const [reportType, setReportType] = useState("overview");

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Reports & Analytics</h1>
          <p className="text-sm text-gray-500 mt-1">Comprehensive business insights and performance metrics</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Download className="size-4" />
          Export Report
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="size-5 text-gray-400" />
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="overview">Overview</option>
              <option value="sales">Sales Report</option>
              <option value="inventory">Inventory Report</option>
              <option value="purchase">Purchase Report</option>
              <option value="customer">Customer Report</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="size-5 text-gray-400" />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="today">Today</option>
              <option value="yesterday">Yesterday</option>
              <option value="last-7-days">Last 7 Days</option>
              <option value="last-30-days">Last 30 Days</option>
              <option value="last-6-months">Last 6 Months</option>
              <option value="last-year">Last Year</option>
              <option value="custom">Custom Range</option>
            </select>
          </div>
        </div>
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-gray-600">Total Revenue</p>
            <div className="flex items-center gap-1 text-sm text-green-600">
              <TrendingUp className="size-4" />
              <span>+15.3%</span>
            </div>
          </div>
          <h3 className="text-2xl font-semibold text-gray-900">$316,000</h3>
          <p className="text-xs text-gray-500 mt-1">vs. $274,000 last period</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-gray-600">Total Orders</p>
            <div className="flex items-center gap-1 text-sm text-green-600">
              <TrendingUp className="size-4" />
              <span>+8.7%</span>
            </div>
          </div>
          <h3 className="text-2xl font-semibold text-gray-900">2,791</h3>
          <p className="text-xs text-gray-500 mt-1">vs. 2,567 last period</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-gray-600">Avg Order Value</p>
            <div className="flex items-center gap-1 text-sm text-green-600">
              <TrendingUp className="size-4" />
              <span>+6.1%</span>
            </div>
          </div>
          <h3 className="text-2xl font-semibold text-gray-900">$113.21</h3>
          <p className="text-xs text-gray-500 mt-1">vs. $106.72 last period</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-gray-600">Profit Margin</p>
            <div className="flex items-center gap-1 text-sm text-red-600">
              <TrendingDown className="size-4" />
              <span>-2.3%</span>
            </div>
          </div>
          <h3 className="text-2xl font-semibold text-gray-900">35.8%</h3>
          <p className="text-xs text-gray-500 mt-1">vs. 38.1% last period</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Performance */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Sales & Purchase Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={salesByMonth}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="sales" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} name="Sales" />
              <Area type="monotone" dataKey="purchases" stackId="2" stroke="#ef4444" fill="#ef4444" fillOpacity={0.6} name="Purchases" />
              <Area type="monotone" dataKey="profit" stackId="3" stroke="#22c55e" fill="#22c55e" fillOpacity={0.6} name="Profit" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Inventory Turnover */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Inventory Turnover Rate</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={inventoryTurnover}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="turnover" stroke="#8b5cf6" strokeWidth={3} name="Turnover Rate" />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-4 p-3 bg-purple-50 rounded-lg">
            <p className="text-sm text-purple-900">
              <span className="font-semibold">Average: 5.0x</span> - Healthy inventory turnover indicates efficient stock management
            </p>
          </div>
        </div>
      </div>

      {/* Top Categories */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Categories</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={topCategories}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="category" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip />
            <Legend />
            <Bar dataKey="sales" fill="#3b82f6" name="Sales ($)" />
            <Bar dataKey="orders" fill="#22c55e" name="Orders" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Warehouse Performance */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Warehouse Performance</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Warehouse</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Orders</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Rate</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Avg Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {warehousePerformance.map((wh) => (
                  <tr key={wh.warehouse} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{wh.warehouse}</td>
                    <td className="px-6 py-4 text-sm text-right text-gray-900">{wh.orders}</td>
                    <td className="px-6 py-4 text-sm text-right">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                          wh.fulfillmentRate >= 98 ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {wh.fulfillmentRate}%
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-right text-gray-900">{wh.avgTime} days</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Customer Segments */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Customer Segments</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Segment</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Customers</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Revenue</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Avg Order</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {customerSegments.map((seg) => (
                  <tr key={seg.segment} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          seg.segment === "Premium"
                            ? "bg-purple-100 text-purple-800"
                            : seg.segment === "Regular"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-green-100 text-green-800"
                        }`}
                      >
                        {seg.segment}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-right text-gray-900">{seg.customers}</td>
                    <td className="px-6 py-4 text-sm text-right text-gray-900">${seg.revenue.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm text-right text-gray-900">${seg.avgOrder}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Performance Heatmap Placeholder */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Performance Heatmap</h2>
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 42 }).map((_, i) => {
            const intensity = Math.random();
            return (
              <div
                key={i}
                className="aspect-square rounded"
                style={{
                  backgroundColor:
                    intensity > 0.7 ? "#22c55e" : intensity > 0.4 ? "#eab308" : intensity > 0.2 ? "#f59e0b" : "#ef4444",
                }}
                title={`Day ${i + 1}: ${(intensity * 100).toFixed(0)}% activity`}
              />
            );
          })}
        </div>
        <div className="flex items-center justify-between mt-4 text-xs text-gray-500">
          <span>Low Activity</span>
          <div className="flex items-center gap-1">
            <div className="size-4 rounded bg-red-500" />
            <div className="size-4 rounded bg-orange-500" />
            <div className="size-4 rounded bg-yellow-500" />
            <div className="size-4 rounded bg-green-500" />
          </div>
          <span>High Activity</span>
        </div>
      </div>
    </div>
  );
}
