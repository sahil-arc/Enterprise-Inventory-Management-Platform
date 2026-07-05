import { useState } from "react";
import { Search, Plus, Filter, Download, Eye, Edit, Trash2, X, UserCircle, Phone, Mail, MapPin, TrendingUp, CheckCircle, Clock, XCircle } from "lucide-react";

const customers = [
  { id: "CUS-001", name: "Acme Corporation", contact: "Robert Adams", phone: "+1 (555) 110-2200", email: "robert@acme.com", city: "New York", segment: "Enterprise", status: "Active", creditLimit: 500000, outstanding: 125000, totalOrders: 312, totalSpend: 2100000, lastOrder: "2024-02-06" },
  { id: "CUS-002", name: "TechStart Inc.", contact: "Jenny Liu", phone: "+1 (555) 220-3300", email: "jenny@techstart.com", city: "San Francisco", segment: "SMB", status: "Active", creditLimit: 100000, outstanding: 28000, totalOrders: 145, totalSpend: 650000, lastOrder: "2024-02-05" },
  { id: "CUS-003", name: "Global Traders LLC", contact: "Michael Scott", phone: "+1 (555) 330-4400", email: "michael@globaltraders.com", city: "Chicago", segment: "Enterprise", status: "On Credit Hold", creditLimit: 250000, outstanding: 248000, totalOrders: 98, totalSpend: 980000, lastOrder: "2024-01-20" },
  { id: "CUS-004", name: "Metro Supplies Co.", contact: "Sandra Brooks", phone: "+1 (555) 440-5500", email: "sandra@metrosupplies.com", city: "Houston", segment: "SMB", status: "Active", creditLimit: 75000, outstanding: 12000, totalOrders: 67, totalSpend: 320000, lastOrder: "2024-02-04" },
  { id: "CUS-005", name: "Prime Retail Group", contact: "Tom Parker", phone: "+1 (555) 550-6600", email: "tom@primeretail.com", city: "Miami", segment: "Enterprise", status: "Active", creditLimit: 800000, outstanding: 340000, totalOrders: 456, totalSpend: 3800000, lastOrder: "2024-02-06" },
  { id: "CUS-006", name: "City Electronics", contact: "Amanda Gray", phone: "+1 (555) 660-7700", email: "amanda@cityelec.com", city: "Phoenix", segment: "Retail", status: "Inactive", creditLimit: 50000, outstanding: 0, totalOrders: 23, totalSpend: 89000, lastOrder: "2023-11-15" },
  { id: "CUS-007", name: "Sunrise Wholesale", contact: "Kevin Chang", phone: "+1 (555) 770-8800", email: "kevin@sunrise.com", city: "Seattle", segment: "SMB", status: "Active", creditLimit: 150000, outstanding: 45000, totalOrders: 189, totalSpend: 870000, lastOrder: "2024-02-03" },
];

const statusConfig: Record<string, { color: string; icon: React.ElementType }> = {
  Active: { color: "bg-green-100 text-green-700", icon: CheckCircle },
  "On Credit Hold": { color: "bg-yellow-100 text-yellow-700", icon: Clock },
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

const segmentColors: Record<string, string> = {
  Enterprise: "bg-purple-100 text-purple-700",
  SMB: "bg-blue-100 text-blue-700",
  Retail: "bg-orange-100 text-orange-700",
};

function CustomerModal({ customer, onClose }: { customer?: typeof customers[0]; onClose: () => void }) {
  const isEdit = !!customer;
  const [form, setForm] = useState({
    name: customer?.name || "",
    contact: customer?.contact || "",
    phone: customer?.phone || "",
    email: customer?.email || "",
    city: customer?.city || "",
    segment: customer?.segment || "SMB",
    creditLimit: customer?.creditLimit?.toString() || "",
    status: customer?.status || "Active",
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg mx-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">{isEdit ? "Edit Customer" : "Add New Customer"}</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X className="size-5 text-gray-500" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Company Name <span className="text-red-500">*</span></label>
              <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Company name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Contact Person</label>
              <input value={form.contact} onChange={e => setForm(f => ({ ...f, contact: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Full name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Segment</label>
              <select value={form.segment} onChange={e => setForm(f => ({ ...f, segment: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                {["Enterprise", "SMB", "Retail"].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
              <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="email@company.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone</label>
              <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="+1 (555) 000-0000" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">City</label>
              <input value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="City" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Credit Limit ($)</label>
              <input type="number" value={form.creditLimit} onChange={e => setForm(f => ({ ...f, creditLimit: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="0" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Status</label>
              <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                {["Active", "On Credit Hold", "Inactive"].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
          <button onClick={onClose} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">Cancel</button>
          <button onClick={onClose} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">{isEdit ? "Save Changes" : "Add Customer"}</button>
        </div>
      </div>
    </div>
  );
}

export function CustomersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [segmentFilter, setSegmentFilter] = useState("All");
  const [modal, setModal] = useState<"add" | "edit" | "view" | null>(null);
  const [selected, setSelected] = useState<typeof customers[0] | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<typeof customers[0] | null>(null);

  const filtered = customers.filter(c =>
    (statusFilter === "All" || c.status === statusFilter) &&
    (segmentFilter === "All" || c.segment === segmentFilter) &&
    (c.name.toLowerCase().includes(search.toLowerCase()) || c.id.toLowerCase().includes(search.toLowerCase()) || c.contact.toLowerCase().includes(search.toLowerCase()))
  );

  const totalOutstanding = customers.reduce((s, c) => s + c.outstanding, 0);
  const totalSpend = customers.reduce((s, c) => s + c.totalSpend, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Customers</h1>
          <p className="text-sm text-gray-500 mt-1">Manage customer accounts and credit information.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm transition-colors">
            <Download className="size-4" /> Export
          </button>
          <button onClick={() => setModal("add")} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm transition-colors">
            <Plus className="size-4" /> Add Customer
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Customers", value: customers.length, sub: "accounts", color: "text-blue-600" },
          { label: "Active", value: customers.filter(c => c.status === "Active").length, sub: "accounts", color: "text-green-600" },
          { label: "Outstanding Balance", value: `$${(totalOutstanding / 1000).toFixed(0)}K`, sub: "receivables", color: "text-yellow-600" },
          { label: "Total Revenue", value: `$${(totalSpend / 1000000).toFixed(1)}M`, sub: "lifetime", color: "text-purple-600" },
        ].map(card => (
          <div key={card.label} className="bg-white rounded-lg border border-gray-200 p-5">
            <p className="text-sm text-gray-500">{card.label}</p>
            <p className={`text-2xl font-semibold mt-1 ${card.color}`}>{card.value}</p>
            <p className="text-xs text-gray-400 mt-0.5">{card.sub}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-4 flex items-center gap-4 flex-wrap">
        <div className="relative flex-1 min-w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search customers..." className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div className="flex items-center gap-3">
          <Filter className="size-4 text-gray-400" />
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>All</option>
            <option>Active</option>
            <option>On Credit Hold</option>
            <option>Inactive</option>
          </select>
          <select value={segmentFilter} onChange={e => setSegmentFilter(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>All</option>
            <option>Enterprise</option>
            <option>SMB</option>
            <option>Retail</option>
          </select>
        </div>
        <span className="text-sm text-gray-500">{filtered.length} customers</span>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {["Customer ID", "Company", "Segment", "Contact", "Credit Limit", "Outstanding", "Orders", "Last Order", "Status", "Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(c => {
              const utilizationPct = Math.round((c.outstanding / c.creditLimit) * 100);
              return (
                <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-blue-600">{c.id}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="size-8 bg-purple-100 rounded-lg flex items-center justify-center">
                        <UserCircle className="size-4 text-purple-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{c.name}</p>
                        <p className="text-xs text-gray-500 flex items-center gap-1"><MapPin className="size-3" />{c.city}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3"><span className={`text-xs font-medium px-2.5 py-1 rounded-full ${segmentColors[c.segment]}`}>{c.segment}</span></td>
                  <td className="px-4 py-3">
                    <p className="text-sm text-gray-900">{c.contact}</p>
                    <p className="text-xs text-gray-500">{c.email}</p>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-900">${(c.creditLimit / 1000).toFixed(0)}K</td>
                  <td className="px-4 py-3">
                    <p className="text-sm text-gray-900">${(c.outstanding / 1000).toFixed(0)}K</p>
                    <div className="w-20 h-1.5 bg-gray-200 rounded-full mt-1">
                      <div className={`h-1.5 rounded-full ${utilizationPct > 90 ? "bg-red-500" : utilizationPct > 60 ? "bg-yellow-500" : "bg-green-500"}`} style={{ width: `${Math.min(utilizationPct, 100)}%` }} />
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-900">{c.totalOrders}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{c.lastOrder}</td>
                  <td className="px-4 py-3"><StatusBadge status={c.status} /></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => { setSelected(c); setModal("view"); }} className="p-1.5 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700 transition-colors"><Eye className="size-4" /></button>
                      <button onClick={() => { setSelected(c); setModal("edit"); }} className="p-1.5 hover:bg-blue-50 rounded text-gray-500 hover:text-blue-600 transition-colors"><Edit className="size-4" /></button>
                      <button onClick={() => setDeleteConfirm(c)} className="p-1.5 hover:bg-red-50 rounded text-gray-500 hover:text-red-600 transition-colors"><Trash2 className="size-4" /></button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <UserCircle className="size-12 text-gray-300 mb-3" />
            <p className="text-gray-500 font-medium">No customers found</p>
            <p className="text-gray-400 text-sm mt-1">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {(modal === "add" || modal === "edit") && (
        <CustomerModal customer={modal === "edit" ? selected || undefined : undefined} onClose={() => setModal(null)} />
      )}

      {modal === "view" && selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Customer Details</h2>
              <button onClick={() => setModal(null)} className="p-2 hover:bg-gray-100 rounded-lg"><X className="size-5 text-gray-500" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-4">
                <div className="size-14 bg-purple-100 rounded-xl flex items-center justify-center"><UserCircle className="size-7 text-purple-600" /></div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">{selected.name}</h3>
                  <p className="text-sm text-gray-500">{selected.id}</p>
                  <div className="flex gap-2 mt-1">
                    <StatusBadge status={selected.status} />
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${segmentColors[selected.segment]}`}>{selected.segment}</span>
                  </div>
                </div>
              </div>
              {[
                { icon: Phone, value: selected.phone },
                { icon: Mail, value: selected.email },
                { icon: MapPin, value: selected.city },
              ].map((row, i) => (
                <div key={i} className="flex items-center gap-3">
                  <row.icon className="size-4 text-gray-400" />
                  <span className="text-sm text-gray-900">{row.value}</span>
                </div>
              ))}
              <div className="grid grid-cols-3 gap-4 pt-2 border-t border-gray-100">
                <div className="text-center"><p className="text-xl font-semibold text-gray-900">{selected.totalOrders}</p><p className="text-xs text-gray-500">Orders</p></div>
                <div className="text-center"><p className="text-xl font-semibold text-gray-900">${(selected.outstanding / 1000).toFixed(0)}K</p><p className="text-xs text-gray-500">Outstanding</p></div>
                <div className="text-center"><p className="text-xl font-semibold text-gray-900">${(selected.creditLimit / 1000).toFixed(0)}K</p><p className="text-xs text-gray-500">Credit Limit</p></div>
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
              <h3 className="font-semibold text-gray-900">Delete Customer</h3>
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
