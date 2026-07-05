import { useState } from "react";
import { Search, Plus, Filter, Download, Eye, Edit, Trash2, X, Building2, Phone, Mail, MapPin, Star, CheckCircle, AlertCircle, XCircle } from "lucide-react";

const vendors = [
  { id: "VEN-001", name: "TechSupply Co.", contact: "Mark Wilson", phone: "+1 (555) 100-2200", email: "mark@techsupply.com", city: "New York", category: "Electronics", status: "Active", rating: 4.8, totalOrders: 145, totalValue: 580000, paymentTerms: "Net 30" },
  { id: "VEN-002", name: "Global Parts Ltd.", contact: "Sarah Chen", phone: "+1 (555) 200-3300", email: "sarah@globalparts.com", city: "Los Angeles", category: "Components", status: "Active", rating: 4.5, totalOrders: 98, totalValue: 320000, paymentTerms: "Net 45" },
  { id: "VEN-003", name: "MegaSource Inc.", contact: "James Ford", phone: "+1 (555) 300-4400", email: "james@megasource.com", city: "Chicago", category: "Raw Materials", status: "On Hold", rating: 3.9, totalOrders: 67, totalValue: 210000, paymentTerms: "Net 15" },
  { id: "VEN-004", name: "FastTrack Supplies", contact: "Emily Brown", phone: "+1 (555) 400-5500", email: "emily@fasttrack.com", city: "Houston", category: "Packaging", status: "Active", rating: 4.2, totalOrders: 112, totalValue: 145000, paymentTerms: "Net 30" },
  { id: "VEN-005", name: "Prime Distributors", contact: "David Lee", phone: "+1 (555) 500-6600", email: "david@primedist.com", city: "Phoenix", category: "Electronics", status: "Inactive", rating: 2.8, totalOrders: 23, totalValue: 89000, paymentTerms: "Net 60" },
  { id: "VEN-006", name: "Quality Goods Corp", contact: "Lisa Martinez", phone: "+1 (555) 600-7700", email: "lisa@qualitygoods.com", city: "San Diego", category: "Components", status: "Active", rating: 4.7, totalOrders: 189, totalValue: 720000, paymentTerms: "Net 30" },
  { id: "VEN-007", name: "Alliance Materials", contact: "Robert Kim", phone: "+1 (555) 700-8800", email: "robert@alliance.com", city: "Dallas", category: "Raw Materials", status: "Active", rating: 4.1, totalOrders: 76, totalValue: 230000, paymentTerms: "Net 45" },
];

const statusConfig: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  Active: { label: "Active", color: "bg-green-100 text-green-700", icon: CheckCircle },
  "On Hold": { label: "On Hold", color: "bg-yellow-100 text-yellow-700", icon: AlertCircle },
  Inactive: { label: "Inactive", color: "bg-red-100 text-red-700", icon: XCircle },
};

function StatusBadge({ status }: { status: string }) {
  const cfg = statusConfig[status] || statusConfig.Inactive;
  const Icon = cfg.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cfg.color}`}>
      <Icon className="size-3" />
      {cfg.label}
    </span>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      <Star className="size-3.5 text-yellow-400 fill-yellow-400" />
      <span className="text-sm text-gray-700">{rating.toFixed(1)}</span>
    </div>
  );
}

function VendorModal({ vendor, onClose }: { vendor?: (typeof vendors)[0]; onClose: () => void }) {
  const isEdit = !!vendor;
  const [form, setForm] = useState({
    name: vendor?.name || "",
    contact: vendor?.contact || "",
    phone: vendor?.phone || "",
    email: vendor?.email || "",
    city: vendor?.city || "",
    category: vendor?.category || "Electronics",
    paymentTerms: vendor?.paymentTerms || "Net 30",
    status: vendor?.status || "Active",
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg mx-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">{isEdit ? "Edit Vendor" : "Add New Vendor"}</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors"><X className="size-5 text-gray-500" /></button>
        </div>
        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Company Name <span className="text-red-500">*</span></label>
              <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter company name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Contact Person <span className="text-red-500">*</span></label>
              <input value={form.contact} onChange={e => setForm(f => ({ ...f, contact: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Full name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone</label>
              <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="+1 (555) 000-0000" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email <span className="text-red-500">*</span></label>
              <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="email@company.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">City</label>
              <input value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="City" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Category</label>
              <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                {["Electronics", "Components", "Raw Materials", "Packaging"].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Payment Terms</label>
              <select value={form.paymentTerms} onChange={e => setForm(f => ({ ...f, paymentTerms: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                {["Net 15", "Net 30", "Net 45", "Net 60"].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Status</label>
              <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                {["Active", "On Hold", "Inactive"].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
          <button onClick={onClose} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm transition-colors">Cancel</button>
          <button onClick={onClose} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm transition-colors">{isEdit ? "Save Changes" : "Add Vendor"}</button>
        </div>
      </div>
    </div>
  );
}

export function VendorsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [modal, setModal] = useState<"add" | "edit" | "view" | null>(null);
  const [selected, setSelected] = useState<typeof vendors[0] | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<typeof vendors[0] | null>(null);

  const filtered = vendors.filter(v =>
    (statusFilter === "All" || v.status === statusFilter) &&
    (categoryFilter === "All" || v.category === categoryFilter) &&
    (v.name.toLowerCase().includes(search.toLowerCase()) || v.id.toLowerCase().includes(search.toLowerCase()) || v.contact.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Vendors</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your supplier and vendor relationships.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm transition-colors">
            <Download className="size-4" /> Export
          </button>
          <button onClick={() => setModal("add")} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm transition-colors">
            <Plus className="size-4" /> Add Vendor
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Vendors", value: vendors.length, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Active", value: vendors.filter(v => v.status === "Active").length, color: "text-green-600", bg: "bg-green-50" },
          { label: "On Hold", value: vendors.filter(v => v.status === "On Hold").length, color: "text-yellow-600", bg: "bg-yellow-50" },
          { label: "Inactive", value: vendors.filter(v => v.status === "Inactive").length, color: "text-red-600", bg: "bg-red-50" },
        ].map(card => (
          <div key={card.label} className="bg-white rounded-lg border border-gray-200 p-5">
            <p className="text-sm text-gray-500">{card.label}</p>
            <p className={`text-2xl font-semibold mt-1 ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 flex items-center gap-4 flex-wrap">
        <div className="relative flex-1 min-w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search vendors by name, ID, contact..." className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div className="flex items-center gap-3">
          <Filter className="size-4 text-gray-400" />
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>All</option>
            <option>Active</option>
            <option>On Hold</option>
            <option>Inactive</option>
          </select>
          <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>All</option>
            <option>Electronics</option>
            <option>Components</option>
            <option>Raw Materials</option>
            <option>Packaging</option>
          </select>
        </div>
        <span className="text-sm text-gray-500">{filtered.length} vendors</span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {["Vendor ID", "Company", "Contact", "Category", "Payment Terms", "Orders", "Total Value", "Rating", "Status", "Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(v => (
              <tr key={v.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-sm font-medium text-blue-600">{v.id}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="size-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Building2 className="size-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{v.name}</p>
                      <p className="text-xs text-gray-500 flex items-center gap-1"><MapPin className="size-3" />{v.city}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <p className="text-sm text-gray-900">{v.contact}</p>
                  <p className="text-xs text-gray-500 flex items-center gap-1"><Mail className="size-3" />{v.email}</p>
                </td>
                <td className="px-4 py-3"><span className="text-sm text-gray-700 bg-gray-100 px-2 py-0.5 rounded">{v.category}</span></td>
                <td className="px-4 py-3 text-sm text-gray-700">{v.paymentTerms}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{v.totalOrders}</td>
                <td className="px-4 py-3 text-sm font-medium text-gray-900">${(v.totalValue / 1000).toFixed(0)}K</td>
                <td className="px-4 py-3"><StarRating rating={v.rating} /></td>
                <td className="px-4 py-3"><StatusBadge status={v.status} /></td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button onClick={() => { setSelected(v); setModal("view"); }} className="p-1.5 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700 transition-colors"><Eye className="size-4" /></button>
                    <button onClick={() => { setSelected(v); setModal("edit"); }} className="p-1.5 hover:bg-blue-50 rounded text-gray-500 hover:text-blue-600 transition-colors"><Edit className="size-4" /></button>
                    <button onClick={() => setDeleteConfirm(v)} className="p-1.5 hover:bg-red-50 rounded text-gray-500 hover:text-red-600 transition-colors"><Trash2 className="size-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Building2 className="size-12 text-gray-300 mb-3" />
            <p className="text-gray-500 font-medium">No vendors found</p>
            <p className="text-gray-400 text-sm mt-1">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {(modal === "add" || modal === "edit") && (
        <VendorModal vendor={modal === "edit" ? selected || undefined : undefined} onClose={() => setModal(null)} />
      )}

      {modal === "view" && selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Vendor Details</h2>
              <button onClick={() => setModal(null)} className="p-2 hover:bg-gray-100 rounded-lg"><X className="size-5 text-gray-500" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-4">
                <div className="size-14 bg-blue-100 rounded-xl flex items-center justify-center"><Building2 className="size-7 text-blue-600" /></div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">{selected.name}</h3>
                  <p className="text-sm text-gray-500">{selected.id}</p>
                  <StatusBadge status={selected.status} />
                </div>
              </div>
              {[
                { icon: Phone, label: "Phone", value: selected.phone },
                { icon: Mail, label: "Email", value: selected.email },
                { icon: MapPin, label: "City", value: selected.city },
              ].map(row => (
                <div key={row.label} className="flex items-center gap-3">
                  <row.icon className="size-4 text-gray-400" />
                  <span className="text-sm text-gray-500 w-16">{row.label}</span>
                  <span className="text-sm text-gray-900">{row.value}</span>
                </div>
              ))}
              <div className="grid grid-cols-3 gap-4 pt-2 border-t border-gray-100">
                <div className="text-center"><p className="text-xl font-semibold text-gray-900">{selected.totalOrders}</p><p className="text-xs text-gray-500">Orders</p></div>
                <div className="text-center"><p className="text-xl font-semibold text-gray-900">${(selected.totalValue / 1000).toFixed(0)}K</p><p className="text-xs text-gray-500">Total Value</p></div>
                <div className="text-center"><StarRating rating={selected.rating} /><p className="text-xs text-gray-500 mt-0.5">Rating</p></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm mx-4 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="size-10 bg-red-100 rounded-full flex items-center justify-center"><Trash2 className="size-5 text-red-600" /></div>
              <h3 className="font-semibold text-gray-900">Delete Vendor</h3>
            </div>
            <p className="text-sm text-gray-600 mb-6">Are you sure you want to delete <strong>{deleteConfirm.name}</strong>? This action cannot be undone.</p>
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
