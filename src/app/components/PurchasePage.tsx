import { useState } from "react";
import { Search, Plus, Filter, Download, Eye, Edit, Trash2, X, ShoppingCart, CheckCircle, Clock, XCircle, AlertCircle, ChevronDown, FileText } from "lucide-react";

const purchaseOrders = [
  { id: "PO-2024-001", vendor: "TechSupply Co.", vendorId: "VEN-001", date: "2024-02-06", expectedDate: "2024-02-20", items: 12, qty: 450, total: 85400, status: "Approved", paymentStatus: "Pending", approvedBy: "John Doe" },
  { id: "PO-2024-002", vendor: "Global Parts Ltd.", vendorId: "VEN-002", date: "2024-02-05", expectedDate: "2024-02-18", items: 8, qty: 280, total: 42000, status: "Pending Approval", paymentStatus: "Not Applicable", approvedBy: "" },
  { id: "PO-2024-003", vendor: "MegaSource Inc.", vendorId: "VEN-003", date: "2024-02-04", expectedDate: "2024-02-15", items: 5, qty: 120, total: 28500, status: "GRN Pending", paymentStatus: "Paid", approvedBy: "Sarah Lee" },
  { id: "PO-2024-004", vendor: "FastTrack Supplies", vendorId: "VEN-004", date: "2024-02-03", expectedDate: "2024-02-14", items: 15, qty: 600, total: 124000, status: "Received", paymentStatus: "Paid", approvedBy: "John Doe" },
  { id: "PO-2024-005", vendor: "Quality Goods Corp", vendorId: "VEN-006", date: "2024-02-02", expectedDate: "2024-02-12", items: 3, qty: 80, total: 18000, status: "Cancelled", paymentStatus: "Refunded", approvedBy: "" },
  { id: "PO-2024-006", vendor: "Alliance Materials", vendorId: "VEN-007", date: "2024-02-01", expectedDate: "2024-02-11", items: 9, qty: 320, total: 56000, status: "Approved", paymentStatus: "Partial", approvedBy: "Sarah Lee" },
];

const statusConfig: Record<string, { color: string; icon: React.ElementType }> = {
  "Approved": { color: "bg-green-100 text-green-700", icon: CheckCircle },
  "Pending Approval": { color: "bg-yellow-100 text-yellow-700", icon: Clock },
  "GRN Pending": { color: "bg-blue-100 text-blue-700", icon: AlertCircle },
  "Received": { color: "bg-teal-100 text-teal-700", icon: CheckCircle },
  "Cancelled": { color: "bg-red-100 text-red-700", icon: XCircle },
};

const paymentConfig: Record<string, string> = {
  "Paid": "bg-green-100 text-green-700",
  "Pending": "bg-yellow-100 text-yellow-700",
  "Partial": "bg-orange-100 text-orange-700",
  "Refunded": "bg-purple-100 text-purple-700",
  "Not Applicable": "bg-gray-100 text-gray-500",
};

function StatusBadge({ status }: { status: string }) {
  const cfg = statusConfig[status] || { color: "bg-gray-100 text-gray-700", icon: Clock };
  const Icon = cfg.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cfg.color}`}>
      <Icon className="size-3" />
      {status}
    </span>
  );
}

const poItems = [
  { sku: "SKU-001", name: "Premium Widget A", qty: 100, unitPrice: 85, total: 8500 },
  { sku: "SKU-002", name: "Standard Component B", qty: 200, unitPrice: 42, total: 8400 },
  { sku: "SKU-003", name: "Basic Tool C", qty: 150, unitPrice: 29, total: 4350 },
];

function POModal({ po, onClose }: { po?: typeof purchaseOrders[0]; onClose: () => void }) {
  const isView = !!po;
  const [form, setForm] = useState({
    vendor: po?.vendor || "",
    expectedDate: po?.expectedDate || "",
    notes: "",
  });

  if (isView && po) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] flex flex-col">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">{po.id}</h2>
              <p className="text-sm text-gray-500">Purchase Order Details</p>
            </div>
            <div className="flex items-center gap-3">
              <StatusBadge status={po.status} />
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X className="size-5 text-gray-500" /></button>
            </div>
          </div>
          <div className="p-6 space-y-6 overflow-y-auto">
            <div className="grid grid-cols-3 gap-6">
              {[
                { label: "Vendor", value: po.vendor },
                { label: "Order Date", value: po.date },
                { label: "Expected Delivery", value: po.expectedDate },
                { label: "Items", value: po.items },
                { label: "Total Qty", value: po.qty },
                { label: "Approved By", value: po.approvedBy || "—" },
              ].map(f => (
                <div key={f.label}>
                  <p className="text-xs text-gray-500 mb-1">{f.label}</p>
                  <p className="text-sm font-medium text-gray-900">{f.value}</p>
                </div>
              ))}
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Order Items</h3>
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    {["SKU", "Product", "Qty", "Unit Price", "Total"].map(h => (
                      <th key={h} className="text-left px-3 py-2 text-xs font-medium text-gray-500">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {poItems.map(item => (
                    <tr key={item.sku}>
                      <td className="px-3 py-2 text-xs text-blue-600 font-mono">{item.sku}</td>
                      <td className="px-3 py-2 text-sm text-gray-900">{item.name}</td>
                      <td className="px-3 py-2 text-sm text-gray-700">{item.qty}</td>
                      <td className="px-3 py-2 text-sm text-gray-700">${item.unitPrice}</td>
                      <td className="px-3 py-2 text-sm font-medium text-gray-900">${item.total.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-gray-50">
                  <tr>
                    <td colSpan={4} className="px-3 py-2 text-sm font-semibold text-gray-900 text-right">Grand Total</td>
                    <td className="px-3 py-2 text-sm font-bold text-blue-600">${po.total.toLocaleString()}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
          <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
            {po.status === "Pending Approval" && (
              <>
                <button onClick={onClose} className="px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 text-sm">Reject</button>
                <button onClick={onClose} className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm">Approve PO</button>
              </>
            )}
            {po.status === "Approved" && (
              <button onClick={onClose} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">Create GRN</button>
            )}
            <button onClick={onClose} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">Close</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Create Purchase Order</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X className="size-5 text-gray-500" /></button>
        </div>
        <div className="p-6 space-y-5 overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Vendor <span className="text-red-500">*</span></label>
              <select value={form.vendor} onChange={e => setForm(f => ({ ...f, vendor: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">Select vendor...</option>
                <option>TechSupply Co.</option>
                <option>Global Parts Ltd.</option>
                <option>MegaSource Inc.</option>
                <option>FastTrack Supplies</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Expected Delivery Date</label>
              <input type="date" value={form.expectedDate} onChange={e => setForm(f => ({ ...f, expectedDate: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Warehouse</label>
              <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Main Distribution Center</option>
                <option>West Coast Hub</option>
                <option>South Fulfillment Center</option>
              </select>
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-900">Order Items</h3>
              <button className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700"><Plus className="size-4" /> Add Item</button>
            </div>
            <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
              <thead className="bg-gray-50">
                <tr>
                  {["Product", "SKU", "Qty", "Unit Price", "Total", ""].map(h => (
                    <th key={h} className="text-left px-3 py-2 text-xs font-medium text-gray-500">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {poItems.map((item, i) => (
                  <tr key={i}>
                    <td className="px-3 py-2"><input defaultValue={item.name} className="w-full border border-gray-200 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" /></td>
                    <td className="px-3 py-2 text-xs text-blue-600 font-mono">{item.sku}</td>
                    <td className="px-3 py-2"><input type="number" defaultValue={item.qty} className="w-16 border border-gray-200 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" /></td>
                    <td className="px-3 py-2"><input type="number" defaultValue={item.unitPrice} className="w-20 border border-gray-200 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" /></td>
                    <td className="px-3 py-2 text-sm font-medium text-gray-900">${item.total.toLocaleString()}</td>
                    <td className="px-3 py-2"><button className="text-gray-400 hover:text-red-500 transition-colors"><X className="size-4" /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Notes</label>
            <textarea value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} rows={2} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Internal notes..." />
          </div>
        </div>
        <div className="flex items-center justify-between p-6 border-t border-gray-200">
          <p className="text-sm font-semibold text-gray-900">Total: <span className="text-blue-600">$21,250</span></p>
          <div className="flex items-center gap-3">
            <button onClick={onClose} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">Cancel</button>
            <button onClick={onClose} className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 text-sm">Save Draft</button>
            <button onClick={onClose} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">Submit for Approval</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PurchasePage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [modal, setModal] = useState<"create" | "view" | null>(null);
  const [selected, setSelected] = useState<typeof purchaseOrders[0] | null>(null);

  const filtered = purchaseOrders.filter(p =>
    (statusFilter === "All" || p.status === statusFilter) &&
    (p.id.toLowerCase().includes(search.toLowerCase()) || p.vendor.toLowerCase().includes(search.toLowerCase()))
  );

  const totalValue = purchaseOrders.reduce((s, p) => s + p.total, 0);
  const pending = purchaseOrders.filter(p => p.status === "Pending Approval").length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Purchase Orders</h1>
          <p className="text-sm text-gray-500 mt-1">Manage procurement and vendor purchase orders.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm transition-colors">
            <Download className="size-4" /> Export
          </button>
          <button onClick={() => setModal("create")} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm transition-colors">
            <Plus className="size-4" /> Create PO
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Orders", value: purchaseOrders.length, color: "text-blue-600" },
          { label: "Pending Approval", value: pending, color: "text-yellow-600" },
          { label: "GRN Pending", value: purchaseOrders.filter(p => p.status === "GRN Pending").length, color: "text-indigo-600" },
          { label: "Total Value", value: `$${(totalValue / 1000).toFixed(0)}K`, color: "text-green-600" },
        ].map(card => (
          <div key={card.label} className="bg-white rounded-lg border border-gray-200 p-5">
            <p className="text-sm text-gray-500">{card.label}</p>
            <p className={`text-2xl font-semibold mt-1 ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>

      {pending > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-center gap-3">
          <AlertCircle className="size-5 text-yellow-600 flex-shrink-0" />
          <p className="text-sm text-yellow-800"><strong>{pending} purchase orders</strong> are waiting for approval.</p>
          <button className="ml-auto text-sm text-yellow-700 font-medium hover:underline">Review Now</button>
        </div>
      )}

      <div className="bg-white rounded-lg border border-gray-200 p-4 flex items-center gap-4">
        <div className="relative flex-1 min-w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search PO number, vendor..." className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option>All</option>
          <option>Pending Approval</option>
          <option>Approved</option>
          <option>GRN Pending</option>
          <option>Received</option>
          <option>Cancelled</option>
        </select>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {["PO Number", "Vendor", "Date", "Expected", "Items", "Total", "Payment", "Status", "Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(po => (
              <tr key={po.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-sm font-medium text-blue-600">{po.id}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{po.vendor}</td>
                <td className="px-4 py-3 text-sm text-gray-500">{po.date}</td>
                <td className="px-4 py-3 text-sm text-gray-500">{po.expectedDate}</td>
                <td className="px-4 py-3 text-sm text-gray-700">{po.items} items</td>
                <td className="px-4 py-3 text-sm font-semibold text-gray-900">${po.total.toLocaleString()}</td>
                <td className="px-4 py-3"><span className={`text-xs font-medium px-2.5 py-1 rounded-full ${paymentConfig[po.paymentStatus]}`}>{po.paymentStatus}</span></td>
                <td className="px-4 py-3"><StatusBadge status={po.status} /></td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button onClick={() => { setSelected(po); setModal("view"); }} className="p-1.5 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700 transition-colors"><Eye className="size-4" /></button>
                    {po.status === "Pending Approval" && (
                      <button className="p-1.5 hover:bg-green-50 rounded text-gray-500 hover:text-green-600 transition-colors"><CheckCircle className="size-4" /></button>
                    )}
                    <button className="p-1.5 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700 transition-colors"><FileText className="size-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal === "create" && <POModal onClose={() => setModal(null)} />}
      {modal === "view" && selected && <POModal po={selected} onClose={() => setModal(null)} />}
    </div>
  );
}
