import { useState } from "react";
import { AlertTriangle, Package, Filter, ArrowUpDown, Download } from "lucide-react";

interface StockItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  warehouse: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  status: "In Stock" | "Low Stock" | "Out of Stock" | "Overstocked";
  lastRestocked: string;
  expiryDate?: string;
}

const mockStockData: StockItem[] = [
  {
    id: "1",
    sku: "SKU-001",
    name: "Premium Widget A",
    category: "Electronics",
    warehouse: "Main Warehouse",
    currentStock: 450,
    minStock: 100,
    maxStock: 1000,
    status: "In Stock",
    lastRestocked: "2024-02-01",
  },
  {
    id: "2",
    sku: "SKU-002",
    name: "Standard Component B",
    category: "Components",
    warehouse: "South Warehouse",
    currentStock: 28,
    minStock: 50,
    maxStock: 500,
    status: "Low Stock",
    lastRestocked: "2024-01-15",
  },
  {
    id: "3",
    sku: "SKU-003",
    name: "Basic Tool C",
    category: "Tools",
    warehouse: "Main Warehouse",
    currentStock: 0,
    minStock: 25,
    maxStock: 200,
    status: "Out of Stock",
    lastRestocked: "2024-01-10",
  },
  {
    id: "4",
    sku: "SKU-004",
    name: "Advanced Kit D",
    category: "Kits",
    warehouse: "North Warehouse",
    currentStock: 15,
    minStock: 30,
    maxStock: 300,
    status: "Low Stock",
    lastRestocked: "2024-01-28",
  },
  {
    id: "5",
    sku: "SKU-005",
    name: "Starter Pack E",
    category: "Packages",
    warehouse: "Main Warehouse",
    currentStock: 189,
    minStock: 50,
    maxStock: 400,
    status: "In Stock",
    lastRestocked: "2024-02-03",
  },
  {
    id: "6",
    sku: "SKU-006",
    name: "Professional Set F",
    category: "Sets",
    warehouse: "South Warehouse",
    currentStock: 8,
    minStock: 20,
    maxStock: 150,
    status: "Low Stock",
    lastRestocked: "2024-01-20",
    expiryDate: "2024-03-15",
  },
  {
    id: "7",
    sku: "SKU-007",
    name: "Industrial Module G",
    category: "Modules",
    warehouse: "North Warehouse",
    currentStock: 1200,
    minStock: 100,
    maxStock: 800,
    status: "Overstocked",
    lastRestocked: "2024-02-05",
  },
];

export function InventoryPage() {
  const [stockData, setStockData] = useState<StockItem[]>(mockStockData);
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterWarehouse, setFilterWarehouse] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState<keyof StockItem>("name");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  // Calculate KPIs
  const totalItems = stockData.length;
  const lowStockCount = stockData.filter((item) => item.status === "Low Stock").length;
  const outOfStockCount = stockData.filter((item) => item.status === "Out of Stock").length;
  const expiringCount = stockData.filter((item) => {
    if (!item.expiryDate) return false;
    const daysUntilExpiry = Math.ceil((new Date(item.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    return daysUntilExpiry <= 30 && daysUntilExpiry > 0;
  }).length;

  const warehouses = ["All", ...new Set(stockData.map((item) => item.warehouse))];

  const filteredData = stockData
    .filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || item.sku.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = filterStatus === "All" || item.status === filterStatus;
      const matchesWarehouse = filterWarehouse === "All" || item.warehouse === filterWarehouse;
      return matchesSearch && matchesStatus && matchesWarehouse;
    })
    .sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      if (typeof aVal === "string" && typeof bVal === "string") {
        return sortDirection === "asc" ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortDirection === "asc" ? aVal - bVal : bVal - aVal;
      }
      return 0;
    });

  const handleSort = (field: keyof StockItem) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Stock Monitoring</h1>
        <p className="text-sm text-gray-500 mt-1">Real-time inventory tracking and alerts</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-blue-50">
              <Package className="size-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-gray-900">{totalItems}</h3>
              <p className="text-sm text-gray-500">Total Items</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-yellow-300 p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-yellow-50">
              <AlertTriangle className="size-6 text-yellow-600" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-gray-900">{lowStockCount}</h3>
              <p className="text-sm text-gray-500">Low Stock Items</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-red-300 p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-red-50">
              <AlertTriangle className="size-6 text-red-600" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-gray-900">{outOfStockCount}</h3>
              <p className="text-sm text-gray-500">Out of Stock</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-orange-300 p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-orange-50">
              <AlertTriangle className="size-6 text-orange-600" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-gray-900">{expiringCount}</h3>
              <p className="text-sm text-gray-500">Expiring Soon</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-[300px]">
            <input
              type="text"
              placeholder="Search by product name or SKU..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="size-5 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="All">All Status</option>
              <option value="In Stock">In Stock</option>
              <option value="Low Stock">Low Stock</option>
              <option value="Out of Stock">Out of Stock</option>
              <option value="Overstocked">Overstocked</option>
            </select>
            <select
              value={filterWarehouse}
              onChange={(e) => setFilterWarehouse(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {warehouses.map((warehouse) => (
                <option key={warehouse} value={warehouse}>
                  {warehouse === "All" ? "All Warehouses" : warehouse}
                </option>
              ))}
            </select>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="size-4" />
            Export
          </button>
        </div>
      </div>

      {/* Stock Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left">
                  <button
                    onClick={() => handleSort("sku")}
                    className="flex items-center gap-1 text-xs font-semibold text-gray-600 uppercase hover:text-gray-900"
                  >
                    SKU
                    <ArrowUpDown className="size-3" />
                  </button>
                </th>
                <th className="px-6 py-3 text-left">
                  <button
                    onClick={() => handleSort("name")}
                    className="flex items-center gap-1 text-xs font-semibold text-gray-600 uppercase hover:text-gray-900"
                  >
                    Product Name
                    <ArrowUpDown className="size-3" />
                  </button>
                </th>
                <th className="px-6 py-3 text-left">
                  <button
                    onClick={() => handleSort("category")}
                    className="flex items-center gap-1 text-xs font-semibold text-gray-600 uppercase hover:text-gray-900"
                  >
                    Category
                    <ArrowUpDown className="size-3" />
                  </button>
                </th>
                <th className="px-6 py-3 text-left">
                  <button
                    onClick={() => handleSort("warehouse")}
                    className="flex items-center gap-1 text-xs font-semibold text-gray-600 uppercase hover:text-gray-900"
                  >
                    Warehouse
                    <ArrowUpDown className="size-3" />
                  </button>
                </th>
                <th className="px-6 py-3 text-right">
                  <button
                    onClick={() => handleSort("currentStock")}
                    className="flex items-center justify-end gap-1 text-xs font-semibold text-gray-600 uppercase hover:text-gray-900 w-full"
                  >
                    Current Stock
                    <ArrowUpDown className="size-3" />
                  </button>
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Stock Range</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredData.map((item) => {
                const stockPercentage = ((item.currentStock - item.minStock) / (item.maxStock - item.minStock)) * 100;
                return (
                  <tr
                    key={item.id}
                    className={`hover:bg-gray-50 ${
                      item.status === "Out of Stock"
                        ? "bg-red-50"
                        : item.status === "Low Stock"
                        ? "bg-yellow-50"
                        : item.status === "Overstocked"
                        ? "bg-orange-50"
                        : ""
                    }`}
                  >
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.sku}</td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{item.name}</p>
                        {item.expiryDate && (
                          <p className="text-xs text-orange-600 mt-1">
                            Expires: {new Date(item.expiryDate).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{item.category}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{item.warehouse}</td>
                    <td className="px-6 py-4 text-sm text-right font-semibold text-gray-900">{item.currentStock}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              item.status === "Out of Stock"
                                ? "bg-red-600"
                                : item.status === "Low Stock"
                                ? "bg-yellow-600"
                                : item.status === "Overstocked"
                                ? "bg-orange-600"
                                : "bg-green-600"
                            }`}
                            style={{ width: `${Math.max(0, Math.min(100, stockPercentage))}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-500 w-20">
                          {item.minStock} - {item.maxStock}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          item.status === "In Stock"
                            ? "bg-green-100 text-green-800"
                            : item.status === "Low Stock"
                            ? "bg-yellow-100 text-yellow-800"
                            : item.status === "Out of Stock"
                            ? "bg-red-100 text-red-800"
                            : "bg-orange-100 text-orange-800"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {(item.status === "Low Stock" || item.status === "Out of Stock") && (
                        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">Reorder</button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Empty State */}
      {filteredData.length === 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <Package className="size-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No items found</h3>
          <p className="text-sm text-gray-500">Try adjusting your filters or search terms</p>
        </div>
      )}
    </div>
  );
}
