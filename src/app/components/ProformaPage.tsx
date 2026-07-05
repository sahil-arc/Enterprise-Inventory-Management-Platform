import { useState } from "react";
import { Search, Plus, Download, Eye, Edit, Trash2, X, FileText, CheckCircle, Clock, XCircle, Send, Copy } from "lucide-react";

const proformas = [
  { id: "PI-2024-001", customer: "Acme Corporation", customerId: "CUS-001", date: "2024-02-06", validUntil: "2024-02-20", items: 5, subtotal: 48000, tax: 8640, total: 56640, status: "Sent", convertedTo: "" },
  { id: "PI-2024-002", customer: "TechStart Inc.", customerId: "CUS-002", date: "2024-02-05", validUntil: "2024-02-19", items: 3, subtotal: 24500, tax: 4410, total: 28910, status: "Draft", convertedTo: "" },
  { id: "PI-2024-003", customer: "Global Traders LLC", customerId: "CUS-003", date: "2024-02-04", validUntil: "2024-02-18", items: 8, subtotal: 82000, tax: 14760, total: 96760, status: "Approved", convertedTo: "SO-2024-015" },
  { id: "PI-2024-004", customer: "Metro Supplies Co.", customerId: "CUS-004", date: "2024-02-03", validUntil: "2024-02-17", items: 2, subtotal: 12000, tax: 2160, total: 14160, status: "Expired", convertedTo: "" },
  { id: "PI-2024-005", customer: "Prime Retail Group", customerId: "CUS-005", date: "2024-02-02", validUntil: "2024-02-16", items: 12, subtotal: 145000, tax: 26100, total: 171100, status: "Approved", convertedTo: "SO-2024-014" },
  { id: "PI-2024-006", customer: "Sunrise Wholesale", customerId: "CUS-007", date: "2024-02-01", validUntil: "2024-02-15", items: 4, subtotal: 31500, tax: 5670, total: 37170, status: "Rejected", convertedTo: "" },
];

const statusConfig: Record<string, { color: string; icon: React.ElementType }> = {
  Draft: { color: "bg-gray-100 text-gray-700", icon: Clock },
  Sent: { color: "bg-blue-100 text-blue-700", icon: Send },
  Approved: { color: "bg-green-100 text-green-700", icon: CheckCircle },
  Expired: { color: "bg-yellow-100 text-yellow-700", icon: Clock },
  Rejected: { color: "bg-red-100 text-red-700", icon: XCircle },
};

function StatusBadge({ status }: { status: string }) {
  const cfg = statusConfig[status] || statusConfig.Draft;
  const Icon = cfg.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cfg.color}`}>
      <Icon className="size-3" />
      {status}
    </span>
  );
}

const piLineItems = [
  { sku: "SKU-001", name: "Premium Widget A", qty: 50, unitPrice: 320, discount: 5, total: 15200 },
  { sku: "SKU-002", name: "Standard Component B", qty: 100, unitPrice: 180, discount: 0, total: 18000 },
  { sku: "SKU-003", name: "Basic Tool C", qty: 30, unitPrice: 490, discount: 10, total: 13230 },
];

function PIModal({ pi, onClose }: { pi?: typeof proformas[0]; onClose: () => void }) {
  const [form, setForm] = useState({ customer: pi?.customer || "", validDays: "14", notes: "" });

  if (pi) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] flex flex-col">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">{pi.id}</h2>
              <p className="text-sm text-gray-500">Proforma Invoice</p>
            </div>
            <div className="flex items-center gap-3">
              <StatusBadge status={pi.status} />
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X className="size-5 text-gray-500" /></button>
            </div>
          </div>
          <div className="p-6 space-y-5 overflow-y-auto">
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Customer", value: pi.customer },
                { label: "Issue Date", value: pi.date },
                { label: "Valid Until", value: pi.validUntil },
              ].map(f => (
                <div key={f.label}>
                  <p className="text-xs text-gray-500 mb-1">{f.label}</p>
                  <p className="text-sm font-medium text-gray-900">{f.value}</p>
                </div>
              ))}
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Line Items</h3>
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    {["SKU", "Product", "Qty", "Unit Price", "Discount", "Total"].map(h => (
                      <th key={h} className="text-left px-3 py-2 text-xs font-medium text-gray-500">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {piLineItems.map(item => (
                    <tr key={item.sku}>
                      <td className="px-3 py-2 text-xs font-mono text-blue-600">{item.sku}</td>
                      <td className="px-3 py-2 text-sm text-gray-900">{item.name}</td>
                      <td className="px-3 py-2 text-sm text-gray-700">{item.qty}</td>
                      <td className="px-3 py-2 text-sm text-gray-700">${item.unitPrice}</td>
                      <td className="px-3 py-2 text-sm text-gray-500">{item.discount}%</td>
                      <td className="px-3 py-2 text-sm font-medium text-gray-900">${item.total.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex justify-end">
              <div className="w-64 space-y-2">
                <div className="flex justify-between text-sm"><span className="text-gray-500">Subtotal</span><span className="text-gray-900">${pi.subtotal.toLocaleString()}</span></div>
                <div className="flex justify-between text-sm"><span className="text-gray-500">Tax (18%)</span><span className="text-gray-900">${pi.tax.toLocaleString()}</span></div>
                <div className="flex justify-between text-sm font-semibold border-t border-gray-200 pt-2"><span className="text-gray-900">Total</span><span className="text-blue-600">${pi.total.toLocaleString()}</span></div>
              </div>
            </div>
            {pi.convertedTo && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center gap-2">
                <CheckCircle className="size-4 text-green-600" />
                <p className="text-sm text-green-800">Converted to Sales Order <strong>{pi.convertedTo}</strong></p>
              </div>
            )}
          </div>
          <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
            {pi.status === "Draft" && <button onClick={onClose} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"><Send className="size-4" /> Send to Customer</button>}
            {pi.status === "Sent" && <button onClick={onClose} className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"><CheckCircle className="size-4" /> Convert to Order</button>}
            <button onClick={onClose} className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm"><Download className="size-4" /> Download PDF</button>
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
          <h2 className="text-lg font-semibold text-gray-900">Create Proforma Invoice</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X className="size-5 text-gray-500" /></button>
        </div>
        <div className="p-6 space-y-5 overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Customer <span className="text-red-500">*</span></label>
              <select value={form.customer} onChange={e => setForm(f => ({ ...f, customer: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">Select customer...</option>
                <option>Acme Corporation</option>
                <option>TechStart Inc.</option>
                <option>Global Traders LLC</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Valid For (days)</label>
              <select value={form.validDays} onChange={e => setForm(f => ({ ...f, validDays: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                {["7", "14", "21", "30"].map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Tax Rate (%)</label>
              <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>18%</option>
                <option>12%</option>
                <option>5%</option>
                <option>0%</option>
              </select>
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-900">Line Items</h3>
              <button className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700"><Plus className="size-4" /> Add Item</button>
            </div>
            <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
              <thead className="bg-gray-50">
                <tr>
                  {["Product", "Qty", "Unit Price", "Discount %", "Total", ""].map(h => (
                    <th key={h} className="text-left px-3 py-2 text-xs font-medium text-gray-500">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {piLineItems.map(item => (
                  <tr key={item.sku}>
                    <td className="px-3 py-2"><input defaultValue={item.name} className="w-full border border-gray-200 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" /></td>
                    <td className="px-3 py-2"><input type="number" defaultValue={item.qty} className="w-16 border border-gray-200 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" /></td>
                    <td className="px-3 py-2"><input type="number" defaultValue={item.unitPrice} className="w-20 border border-gray-200 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" /></td>
                    <td className="px-3 py-2"><input type="number" defaultValue={item.discount} className="w-14 border border-gray-200 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" /></td>
                    <td className="px-3 py-2 text-sm font-medium text-gray-900">${item.total.toLocaleString()}</td>
                    <td className="px-3 py-2"><button className="text-gray-400 hover:text-red-500"><X className="size-4" /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Notes / Terms</label>
            <textarea value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} rows={2} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Payment terms, delivery conditions..." />
          </div>
        </div>
        <div className="flex items-center justify-between p-6 border-t border-gray-200">
          <p className="text-sm font-semibold text-gray-900">Total: <span className="text-blue-600">$54,482</span></p>
          <div className="flex items-center gap-3">
            <button onClick={onClose} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">Save Draft</button>
            <button onClick={onClose} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"><Send className="size-4" /> Save & Send</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProformaPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [modal, setModal] = useState<"create" | "view" | null>(null);
  const [selected, setSelected] = useState<typeof proformas[0] | null>(null);

  const filtered = proformas.filter(p =>
    (statusFilter === "All" || p.status === statusFilter) &&
    (p.id.toLowerCase().includes(search.toLowerCase()) || p.customer.toLowerCase().includes(search.toLowerCase()))
  );

  const totalValue = proformas.reduce((s, p) => s + p.total, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Proforma Invoices</h1>
          <p className="text-sm text-gray-500 mt-1">Create and track proforma invoices for customers.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm transition-colors">
            <Download className="size-4" /> Export
          </button>
          <button onClick={() => setModal("create")} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm transition-colors">
            <Plus className="size-4" /> Create Proforma
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Proformas", value: proformas.length, color: "text-blue-600" },
          { label: "Approved", value: proformas.filter(p => p.status === "Approved").length, color: "text-green-600" },
          { label: "Pending / Sent", value: proformas.filter(p => ["Draft", "Sent"].includes(p.status)).length, color: "text-yellow-600" },
          { label: "Total Value", value: `$${(totalValue / 1000).toFixed(0)}K`, color: "text-indigo-600" },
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
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search proforma ID, customer..." className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option>All</option>
          <option>Draft</option>
          <option>Sent</option>
          <option>Approved</option>
          <option>Expired</option>
          <option>Rejected</option>
        </select>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {["PI Number", "Customer", "Issue Date", "Valid Until", "Items", "Subtotal", "Tax", "Total", "Status", "Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(pi => (
              <tr key={pi.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-sm font-medium text-blue-600">{pi.id}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{pi.customer}</td>
                <td className="px-4 py-3 text-sm text-gray-500">{pi.date}</td>
                <td className="px-4 py-3 text-sm text-gray-500">{pi.validUntil}</td>
                <td className="px-4 py-3 text-sm text-gray-700">{pi.items}</td>
                <td className="px-4 py-3 text-sm text-gray-900">${pi.subtotal.toLocaleString()}</td>
                <td className="px-4 py-3 text-sm text-gray-500">${pi.tax.toLocaleString()}</td>
                <td className="px-4 py-3 text-sm font-semibold text-gray-900">${pi.total.toLocaleString()}</td>
                <td className="px-4 py-3"><StatusBadge status={pi.status} /></td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button onClick={() => { setSelected(pi); setModal("view"); }} className="p-1.5 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700 transition-colors"><Eye className="size-4" /></button>
                    <button className="p-1.5 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700 transition-colors"><Copy className="size-4" /></button>
                    <button className="p-1.5 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700 transition-colors"><Download className="size-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal === "create" && <PIModal onClose={() => setModal(null)} />}
      {modal === "view" && selected && <PIModal pi={selected} onClose={() => setModal(null)} />}
    </div>
  );
}
