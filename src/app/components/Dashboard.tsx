import { TrendingUp, TrendingDown, Package, ShoppingCart, AlertCircle, FileText } from "lucide-react";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const kpiData = [
  {
    title: "Total Products",
    value: "12,458",
    change: "+12.5%",
    trend: "up",
    icon: Package,
    color: "blue",
  },
  {
    title: "Active Orders",
    value: "342",
    change: "+8.2%",
    trend: "up",
    icon: ShoppingCart,
    color: "green",
  },
  {
    title: "Low Stock Items",
    value: "28",
    change: "+5",
    trend: "down",
    icon: AlertCircle,
    color: "red",
  },
  {
    title: "Pending Invoices",
    value: "156",
    change: "-3.1%",
    trend: "up",
    icon: FileText,
    color: "yellow",
  },
];

const salesData = [
  { month: "Jan", sales: 42000, orders: 145 },
  { month: "Feb", sales: 38000, orders: 132 },
  { month: "Mar", sales: 52000, orders: 178 },
  { month: "Apr", sales: 61000, orders: 201 },
  { month: "May", sales: 55000, orders: 189 },
  { month: "Jun", sales: 68000, orders: 223 },
];

const inventoryData = [
  { name: "In Stock", value: 8450, color: "#22c55e" },
  { name: "Low Stock", value: 1280, color: "#eab308" },
  { name: "Out of Stock", value: 445, color: "#ef4444" },
  { name: "On Order", value: 2283, color: "#3b82f6" },
];

const topProducts = [
  { name: "Product A - Premium Widget", sku: "SKU-001", sales: 1245, stock: 450, status: "In Stock" },
  { name: "Product B - Standard Component", sku: "SKU-002", sales: 982, stock: 28, status: "Low Stock" },
  { name: "Product C - Basic Tool", sku: "SKU-003", sales: 876, stock: 320, status: "In Stock" },
  { name: "Product D - Advanced Kit", sku: "SKU-004", sales: 654, stock: 0, status: "Out of Stock" },
  { name: "Product E - Starter Pack", sku: "SKU-005", sales: 543, stock: 189, status: "In Stock" },
];

const recentOrders = [
  { id: "ORD-2024-342", customer: "Acme Corp", amount: 15240, status: "Processing", date: "2024-02-06" },
  { id: "ORD-2024-341", customer: "TechStart Inc", amount: 8950, status: "Shipped", date: "2024-02-06" },
  { id: "ORD-2024-340", customer: "Global Traders", amount: 23500, status: "Delivered", date: "2024-02-05" },
  { id: "ORD-2024-339", customer: "Metro Supplies", amount: 12780, status: "Processing", date: "2024-02-05" },
  { id: "ORD-2024-338", customer: "Prime Distributors", amount: 31200, status: "Pending", date: "2024-02-04" },
];

export function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Welcome back! Here's what's happening today.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi) => (
          <div key={kpi.title} className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div className={`p-3 rounded-lg bg-${kpi.color}-50`}>
                <kpi.icon className={`size-6 text-${kpi.color}-600`} />
              </div>
              <div className={`flex items-center gap-1 text-sm ${kpi.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                {kpi.trend === "up" ? <TrendingUp className="size-4" /> : <TrendingDown className="size-4" />}
                <span>{kpi.change}</span>
              </div>
            </div>
            <div className="mt-4">
              <h3 className="text-2xl font-semibold text-gray-900">{kpi.value}</h3>
              <p className="text-sm text-gray-500 mt-1">{kpi.title}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Trend Chart */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Sales Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={2} name="Sales ($)" />
              <Line type="monotone" dataKey="orders" stroke="#22c55e" strokeWidth={2} name="Orders" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Inventory Distribution */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Inventory Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={inventoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {inventoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Top Selling Products</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Product</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Sales</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {topProducts.map((product) => (
                  <tr key={product.sku} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{product.name}</p>
                        <p className="text-xs text-gray-500">{product.sku}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{product.sales}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          product.status === "In Stock"
                            ? "bg-green-100 text-green-800"
                            : product.status === "Low Stock"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {product.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Orders</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Order ID</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Customer</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{order.id}</p>
                        <p className="text-xs text-gray-500">{order.date}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{order.customer}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">${order.amount.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          order.status === "Delivered"
                            ? "bg-green-100 text-green-800"
                            : order.status === "Shipped"
                            ? "bg-blue-100 text-blue-800"
                            : order.status === "Processing"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
