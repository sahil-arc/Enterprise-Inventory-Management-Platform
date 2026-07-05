import { useState } from "react";
import { Search, Plus, Filter, Download, Eye, Edit, Trash2, X, Warehouse, MapPin, Phone, Users, Package, CheckCircle, AlertCircle, XCircle } from "lucide-react";

const warehouses = [
  { id: "WH-001", name: "Main Distribution Center", code: "MDC", type: "Distribution", manager: "Tom Anderson", phone: "+1 (555) 110-2200", address: "1200 Industrial Blvd, New York, NY 10001", city: "New York", capacity: 50000, usedCapacity: 38500, staff: 45, zones: 8, status: "Operational" },
  { id: "WH-002", name: "West Coast Hub", code: "WCH", type: "Regional", manager: "Lisa Chang", phone: "+1 (555) 220-3300", address: "800 Harbor Drive, Los Angeles, CA 90001", city: "Los Angeles", capacity: 35000, usedCapacity: 22000, staff: 28, zones: 5, status: "Operational" },
  { id: "WH-003", name: "Central Storage Facility", code: "CSF", type: "Storage", manager: "Brian Murphy", phone: "+1 (555) 330-4400", address: "450 Commerce Way, Chicago, IL 60601", city: "Chicago", capacity: 28000, usedCapacity: 27500, staff: 20, zones: 4, status: "Near Capacity" },
  { id: "WH-004", name: "South Fulfillment Center", code: "SFC", type: "Fulfillment", manager: "Diana Ross", phone: "+1 (555) 440-5500", address: "300 Shipping Lane, Houston, TX 77001", city: "Houston", capacity: 42000, usedCapacity: 18000, staff: 35, zones: 6, status: "Operational" },
  { id: "WH-005", name: "East Regional Depot", code: "ERD", type: "Regional", manager: "Paul Turner", phone: "+1 (555) 550-6600", address: "600 Trade Route, Boston, MA 02101", city: "Boston", capacity: 22000, usedCapacity: 0, staff: 0, zones: 3, status: "Inactive" },
];

const statusConfig: Record<string, { color: string; icon: React.ElementType }> = {
  Operational: { color: "bg-green-100 text-green-700", icon: CheckCircle },
  "Near Capacity": { color: "bg-yellow-100 text-yellow-700", icon: AlertCircle },
  Inactive: { color: "bg-red-100 text-red-700", icon: XCircle },
};

function StatusBadge({ status }: { status: string }) {
  const cfg = statusConfig[status] || statusConfig.Inactive;
  const Icon = cfg.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cfg.color}`}>
      <Icon className="size-3" />
      {status}
    </span>
  );
}

const typeColors: Record<string, string> = {
  Distribution: "bg-blue-100 text-blue-700",
  Regional: "bg-indigo-100 text-indigo-700",
  Storage: "bg-gray-100 text-gray-700",
  Fulfillment: "bg-teal-100 text-teal-700",
};

function WarehouseModal({ warehouse, onClose }: { warehouse?: typeof warehouses[0]; onClose: () => void }) {
  const isEdit = !!warehouse;
  const [form, setForm] = useState({
    name: warehouse?.name || "",
    code: warehouse?.code || "",
    type: warehouse?.type || "Distribution",
    manager: warehouse?.manager || "",
    phone: warehouse?.phone || "",
    address: warehouse?.address || "",
    city: warehouse?.city || "",
    capacity: warehouse?.capacity?.toString() || "",
    zones: warehouse?.zones?.toString() || "",
    status: warehouse?.status || "Operational",
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg mx-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">{isEdit ? "Edit Warehouse" : "Add Warehouse"}</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X className="size-5 text-gray-500" /></button>
        </div>
        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Warehouse Name <span className="text-red-500">*</span></label>
              <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Code <span className="text-red-500">*</span></label>
              <input value={form.code} onChange={e => setForm(f => ({ ...f, code: e.target.value.toUpperCase() }))} maxLength={6} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Type</label>
              <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                {["Distribution", "Regional", "Storage", "Fulfillment"].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Manager</label>
              <input value={form.manager} onChange={e => setForm(f => ({ ...f, manager: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone</label>
              <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Address</label>
              <input value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Capacity (sq ft)</label>
              <input type="number" value={form.capacity} onChange={e => setForm(f => ({ ...f, capacity: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Number of Zones</label>
              <input type="number" value={form.zones} onChange={e => setForm(f => ({ ...f, zones: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Status</label>
              <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                {["Operational", "Near Capacity", "Inactive"].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
          <button onClick={onClose} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">Cancel</button>
          <button onClick={onClose} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">{isEdit ? "Save Changes" : "Add Warehouse"}</button>
        </div>
      </div>
    </div>
  );
}

export function WarehousesPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [modal, setModal] = useState<"add" | "edit" | "view" | null>(null);
  const [selected, setSelected] = useState<typeof warehouses[0] | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<typeof warehouses[0] | null>(null);

  const filtered = warehouses.filter(w =>
    (statusFilter === "All" || w.status === statusFilter) &&
    (w.name.toLowerCase().includes(search.toLowerCase()) || w.id.toLowerCase().includes(search.toLowerCase()) || w.code.toLowerCase().includes(search.toLowerCase()))
  );

  const totalCapacity = warehouses.reduce((s, w) => s + w.capacity, 0);
  const totalUsed = warehouses.reduce((s, w) => s + w.usedCapacity, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Warehouses</h1>
          <p className="text-sm text-gray-500 mt-1">Manage warehouse locations, zones and capacity.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm transition-colors">
            <Download className="size-4" /> Export
          </button>
          <button onClick={() => setModal("add")} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm transition-colors">
            <Plus className="size-4" /> Add Warehouse
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Warehouses", value: warehouses.length, color: "text-blue-600" },
          { label: "Operational", value: warehouses.filter(w => w.status === "Operational").length, color: "text-green-600" },
          { label: "Total Capacity", value: `${(totalCapacity / 1000).toFixed(0)}K sq ft`, color: "text-indigo-600" },
          { label: "Overall Utilization", value: `${Math.round((totalUsed / totalCapacity) * 100)}%`, color: "text-orange-600" },
        ].map(card => (
          <div key={card.label} className="bg-white rounded-lg border border-gray-200 p-5">
            <p className="text-sm text-gray-500">{card.label}</p>
            <p className={`text-2xl font-semibold mt-1 ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-4 flex items-center gap-4">
        <div className="relative flex-1 min-w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search warehouses..." className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div className="flex items-center gap-3">
          <Filter className="size-4 text-gray-400" />
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>All</option>
            <option>Operational</option>
            <option>Near Capacity</option>
            <option>Inactive</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map(w => {
          const utilPct = Math.round((w.usedCapacity / w.capacity) * 100);
          return (
            <div key={w.id} className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="size-12 bg-blue-50 rounded-xl flex items-center justify-center">
                    <Warehouse className="size-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{w.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs font-mono bg-gray-100 px-2 py-0.5 rounded text-gray-600">{w.code}</span>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${typeColors[w.type]}`}>{w.type}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={w.status} />
                  <div className="flex items-center gap-1">
                    <button onClick={() => { setSelected(w); setModal("edit"); }} className="p-1.5 hover:bg-blue-50 rounded text-gray-400 hover:text-blue-600 transition-colors"><Edit className="size-4" /></button>
                    <button onClick={() => setDeleteConfirm(w)} className="p-1.5 hover:bg-red-50 rounded text-gray-400 hover:text-red-600 transition-colors"><Trash2 className="size-4" /></button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <Users className="size-4 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Staff</p>
                    <p className="text-sm font-medium text-gray-900">{w.staff}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Package className="size-4 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Zones</p>
                    <p className="text-sm font-medium text-gray-900">{w.zones}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="size-4 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">City</p>
                    <p className="text-sm font-medium text-gray-900">{w.city}</p>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-gray-500">Capacity Utilization</span>
                  <span className={`text-xs font-semibold ${utilPct > 90 ? "text-red-600" : utilPct > 70 ? "text-yellow-600" : "text-green-600"}`}>{utilPct}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-2 rounded-full transition-all ${utilPct > 90 ? "bg-red-500" : utilPct > 70 ? "bg-yellow-500" : "bg-green-500"}`}
                    style={{ width: `${utilPct}%` }}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1">{(w.usedCapacity / 1000).toFixed(1)}K / {(w.capacity / 1000).toFixed(0)}K sq ft used</p>
              </div>

              <p className="text-xs text-gray-500 mt-3 flex items-center gap-1"><MapPin className="size-3" />{w.address}</p>
            </div>
          );
        })}
      </div>

      {(modal === "add" || modal === "edit") && (
        <WarehouseModal warehouse={modal === "edit" ? selected || undefined : undefined} onClose={() => setModal(null)} />
      )}

      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm mx-4 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="size-10 bg-red-100 rounded-full flex items-center justify-center"><Trash2 className="size-5 text-red-600" /></div>
              <h3 className="font-semibold text-gray-900">Delete Warehouse</h3>
            </div>
            <p className="text-sm text-gray-600 mb-6">Are you sure you want to delete <strong>{deleteConfirm.name}</strong>?</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">Cancel</button>
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
