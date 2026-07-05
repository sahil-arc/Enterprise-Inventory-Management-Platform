import { useState } from "react";
import { Search, Plus, Download, Filter, Eye, Printer, Tag, CheckCircle, Clock, XCircle, BarChart2, RefreshCw } from "lucide-react";

const labels = [
  { id: "LBL-2024-001", product: "Premium Widget A", sku: "SKU-001", barcode: "8901234567890", labelType: "Product", format: "4x2 inch", qty: 500, printed: 500, status: "Printed", createdBy: "Alice Johnson", date: "2024-02-06" },
  { id: "LBL-2024-002", product: "Standard Component B", sku: "SKU-002", barcode: "8901234567891", labelType: "Shipping", format: "6x4 inch", qty: 200, printed: 150, status: "Partial", createdBy: "Bob Williams", date: "2024-02-05" },
  { id: "LBL-2024-003", product: "Basic Tool C", sku: "SKU-003", barcode: "8901234567892", labelType: "Product", format: "4x2 inch", qty: 350, printed: 0, status: "Pending", createdBy: "Carol Davis", date: "2024-02-05" },
  { id: "LBL-2024-004", product: "Advanced Kit D", sku: "SKU-004", barcode: "8901234567893", labelType: "Carton", format: "8x6 inch", qty: 80, printed: 80, status: "Printed", createdBy: "Alice Johnson", date: "2024-02-04" },
  { id: "LBL-2024-005", product: "Starter Pack E", sku: "SKU-005", barcode: "8901234567894", labelType: "Product", format: "4x2 inch", qty: 120, printed: 0, status: "Pending", createdBy: "Bob Williams", date: "2024-02-03" },
  { id: "LBL-2024-006", product: "Premium Module F", sku: "SKU-006", barcode: "8901234567895", labelType: "Shipping", format: "6x4 inch", qty: 60, printed: 60, status: "Printed", createdBy: "Carol Davis", date: "2024-02-02" },
];

const statusConfig: Record<string, { color: string; icon: React.ElementType }> = {
  Printed: { color: "bg-green-100 text-green-700", icon: CheckCircle },
  Partial: { color: "bg-yellow-100 text-yellow-700", icon: Clock },
  Pending: { color: "bg-gray-100 text-gray-600", icon: Clock },
  Failed: { color: "bg-red-100 text-red-700", icon: XCircle },
};

function StatusBadge({ status }: { status: string }) {
  const cfg = statusConfig[status] || statusConfig.Pending;
  const Icon = cfg.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cfg.color}`}>
      <Icon className="size-3" />
      {status}
    </span>
  );
}

const typeColors: Record<string, string> = {
  Product: "bg-blue-100 text-blue-700",
  Shipping: "bg-purple-100 text-purple-700",
  Carton: "bg-orange-100 text-orange-700",
};

function BarcodePreview({ barcode, sku, product }: { barcode: string; sku: string; product: string }) {
  return (
    <div className="bg-white border-2 border-gray-300 rounded-lg p-4 w-48 font-mono text-center">
      <p className="text-xs font-semibold text-gray-900 mb-1 truncate">{product}</p>
      <div className="flex justify-center gap-px my-2">
        {barcode.split("").map((d, i) => (
          <div key={i} className="flex flex-col gap-px">
            {[...Array(parseInt(d) + 2)].map((_, j) => (
              <div key={j} className={`w-px ${j % 2 === 0 ? "bg-gray-900" : "bg-white"}`} style={{ height: `${Math.random() > 0.5 ? 28 : 20}px` }} />
            ))}
          </div>
        ))}
      </div>
      <p className="text-xs text-gray-700">{barcode}</p>
      <p className="text-xs text-gray-500">{sku}</p>
    </div>
  );
}

function LabelModal({ label, onClose }: { label?: typeof labels[0]; onClose: () => void }) {
  const [form, setForm] = useState({
    product: label?.product || "",
    sku: label?.sku || "",
    labelType: label?.labelType || "Product",
    format: label?.format || "4x2 inch",
    qty: label?.qty?.toString() || "",
  });

  if (label) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-xl mx-4">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">{label.id}</h2>
              <p className="text-sm text-gray-500">Label Details & Preview</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><XCircle className="size-5 text-gray-400" /></button>
          </div>
          <div className="p-6 flex gap-6">
            <div className="flex-1 space-y-3">
              {[
                { label: "Product", value: label.product },
                { label: "SKU", value: label.sku },
                { label: "Barcode", value: label.barcode },
                { label: "Label Type", value: label.labelType },
                { label: "Format", value: label.format },
                { label: "Qty Ordered", value: label.qty },
                { label: "Qty Printed", value: label.printed },
                { label: "Created By", value: label.createdBy },
                { label: "Date", value: label.date },
              ].map(f => (
                <div key={f.label} className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{f.label}</span>
                  <span className="text-sm font-medium text-gray-900">{f.value}</span>
                </div>
              ))}
              <div className="flex items-center justify-between pt-2">
                <span className="text-sm text-gray-500">Status</span>
                <StatusBadge status={label.status} />
              </div>
            </div>
            <div className="flex flex-col items-center gap-3">
              <BarcodePreview barcode={label.barcode} sku={label.sku} product={label.product} />
              <p className="text-xs text-gray-400">Preview (not to scale)</p>
            </div>
          </div>
          <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
            <button onClick={onClose} className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm"><RefreshCw className="size-4" /> Reprint</button>
            <button onClick={onClose} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"><Printer className="size-4" /> Print Labels</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg mx-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Generate Labels</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><XCircle className="size-5 text-gray-400" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Product / SKU <span className="text-red-500">*</span></label>
              <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Select product...</option>
                <option>Premium Widget A (SKU-001)</option>
                <option>Standard Component B (SKU-002)</option>
                <option>Basic Tool C (SKU-003)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Label Type</label>
              <select value={form.labelType} onChange={e => setForm(f => ({ ...f, labelType: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                {["Product", "Shipping", "Carton"].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Label Format</label>
              <select value={form.format} onChange={e => setForm(f => ({ ...f, format: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                {["2x1 inch", "4x2 inch", "6x4 inch", "8x6 inch"].map(f => <option key={f}>{f}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Quantity <span className="text-red-500">*</span></label>
              <input type="number" value={form.qty} onChange={e => setForm(f => ({ ...f, qty: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. 100" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Printer</label>
              <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Zebra ZD420 — Main DC</option>
                <option>Zebra ZD621 — West Hub</option>
                <option>Zebra ZT411 — South FC</option>
              </select>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
          <button onClick={onClose} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">Cancel</button>
          <button onClick={onClose} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"><Printer className="size-4" /> Generate & Print</button>
        </div>
      </div>
    </div>
  );
}

export function LabelingPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [modal, setModal] = useState<"new" | "view" | null>(null);
  const [selected, setSelected] = useState<typeof labels[0] | null>(null);

  const filtered = labels.filter(l =>
    (statusFilter === "All" || l.status === statusFilter) &&
    (typeFilter === "All" || l.labelType === typeFilter) &&
    (l.product.toLowerCase().includes(search.toLowerCase()) || l.sku.toLowerCase().includes(search.toLowerCase()) || l.id.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Labeling & Barcodes</h1>
          <p className="text-sm text-gray-500 mt-1">Generate, print, and manage product and shipping labels.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm transition-colors">
            <Download className="size-4" /> Export
          </button>
          <button onClick={() => setModal("new")} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm transition-colors">
            <Plus className="size-4" /> Generate Labels
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Label Jobs", value: labels.length, color: "text-blue-600" },
          { label: "Printed", value: labels.filter(l => l.status === "Printed").length, color: "text-green-600" },
          { label: "Pending", value: labels.filter(l => l.status === "Pending").length, color: "text-yellow-600" },
          { label: "Total Labels Printed", value: labels.reduce((s, l) => s + l.printed, 0).toLocaleString(), color: "text-indigo-600" },
        ].map(card => (
          <div key={card.label} className="bg-white rounded-lg border border-gray-200 p-5">
            <p className="text-sm text-gray-500">{card.label}</p>
            <p className={`text-2xl font-semibold mt-1 ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-4 flex items-center gap-4 flex-wrap">
        <div className="relative flex-1 min-w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by product, SKU, label ID..." className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option>All</option>
          <option>Printed</option>
          <option>Partial</option>
          <option>Pending</option>
        </select>
        <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option>All</option>
          <option>Product</option>
          <option>Shipping</option>
          <option>Carton</option>
        </select>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {["Label ID", "Product", "SKU", "Barcode", "Type", "Format", "Qty", "Printed", "Progress", "Created By", "Date", "Status", "Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(lbl => {
              const pct = lbl.qty > 0 ? Math.round((lbl.printed / lbl.qty) * 100) : 0;
              return (
                <tr key={lbl.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-blue-600">{lbl.id}</td>
                  <td className="px-4 py-3 text-sm text-gray-900 max-w-32 truncate">{lbl.product}</td>
                  <td className="px-4 py-3 text-xs font-mono text-gray-600">{lbl.sku}</td>
                  <td className="px-4 py-3 text-xs font-mono text-gray-500">{lbl.barcode}</td>
                  <td className="px-4 py-3"><span className={`text-xs font-medium px-2.5 py-1 rounded-full ${typeColors[lbl.labelType]}`}>{lbl.labelType}</span></td>
                  <td className="px-4 py-3 text-sm text-gray-700">{lbl.format}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">{lbl.qty}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">{lbl.printed}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-gray-200 rounded-full">
                        <div className="h-1.5 rounded-full bg-blue-500" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-xs text-gray-500">{pct}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">{lbl.createdBy}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{lbl.date}</td>
                  <td className="px-4 py-3"><StatusBadge status={lbl.status} /></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => { setSelected(lbl); setModal("view"); }} className="p-1.5 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700 transition-colors"><Eye className="size-4" /></button>
                      <button className="p-1.5 hover:bg-blue-50 rounded text-gray-500 hover:text-blue-600 transition-colors"><Printer className="size-4" /></button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {modal === "new" && <LabelModal onClose={() => setModal(null)} />}
      {modal === "view" && selected && <LabelModal label={selected} onClose={() => setModal(null)} />}
    </div>
  );
}
