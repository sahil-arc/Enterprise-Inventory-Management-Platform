import { useState } from "react";
import { Search, Plus, Filter, Download, Eye, X, ClipboardCheck, CheckCircle, XCircle, Clock, AlertCircle, ChevronRight } from "lucide-react";

const inspections = [
  { id: "QC-2024-001", poId: "PO-2024-003", product: "Premium Widget A", vendor: "MegaSource Inc.", inspector: "Alice Johnson", date: "2024-02-06", qtyReceived: 150, qtyPassed: 148, qtyFailed: 2, status: "Passed", defectType: "Minor scratch", warehouse: "Main DC" },
  { id: "QC-2024-002", poId: "PO-2024-004", product: "Standard Component B", vendor: "FastTrack Supplies", inspector: "Bob Williams", date: "2024-02-05", qtyReceived: 200, qtyPassed: 185, qtyFailed: 15, status: "Conditional Pass", defectType: "Dimension variance", warehouse: "West Coast Hub" },
  { id: "QC-2024-003", poId: "PO-2024-001", product: "Basic Tool C", vendor: "TechSupply Co.", inspector: "Carol Davis", date: "2024-02-05", qtyReceived: 100, qtyPassed: 60, qtyFailed: 40, status: "Failed", defectType: "Surface defects", warehouse: "Main DC" },
  { id: "QC-2024-004", poId: "PO-2024-002", product: "Advanced Kit D", vendor: "Global Parts Ltd.", inspector: "Alice Johnson", date: "2024-02-04", qtyReceived: 80, qtyPassed: 80, qtyFailed: 0, status: "Passed", defectType: "—", warehouse: "South FC" },
  { id: "QC-2024-005", poId: "PO-2024-006", product: "Starter Pack E", vendor: "Alliance Materials", inspector: "Bob Williams", date: "2024-02-03", qtyReceived: 120, qtyPassed: 0, qtyFailed: 0, status: "In Progress", defectType: "—", warehouse: "Main DC" },
  { id: "QC-2024-006", poId: "PO-2024-005", product: "Premium Module F", vendor: "Quality Goods Corp", inspector: "Carol Davis", date: "2024-02-02", qtyReceived: 60, qtyPassed: 58, qtyFailed: 2, status: "Passed", defectType: "Cosmetic", warehouse: "West Coast Hub" },
];

const statusConfig: Record<string, { color: string; icon: React.ElementType }> = {
  "Passed": { color: "bg-green-100 text-green-700", icon: CheckCircle },
  "Conditional Pass": { color: "bg-yellow-100 text-yellow-700", icon: AlertCircle },
  "Failed": { color: "bg-red-100 text-red-700", icon: XCircle },
  "In Progress": { color: "bg-blue-100 text-blue-700", icon: Clock },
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

const checklistItems = [
  "Visual inspection — no physical damage or deformities",
  "Dimension check within ±0.5mm tolerance",
  "Weight verification matches specification",
  "Labeling and barcode accuracy",
  "Packaging integrity and seal check",
  "Functional test — operates as specified",
  "Documentation completeness (COA, test reports)",
];

function InspectionModal({ inspection, onClose }: { inspection?: typeof inspections[0]; onClose: () => void }) {
  const [checks, setChecks] = useState<boolean[]>(checklistItems.map(() => false));
  const [qtyPass, setQtyPass] = useState(inspection?.qtyReceived?.toString() || "");
  const [qtyFail, setQtyFail] = useState("0");
  const [notes, setNotes] = useState("");

  if (inspection) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] flex flex-col">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">{inspection.id}</h2>
              <p className="text-sm text-gray-500">Quality Inspection Report</p>
            </div>
            <div className="flex items-center gap-3">
              <StatusBadge status={inspection.status} />
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X className="size-5 text-gray-500" /></button>
            </div>
          </div>
          <div className="p-6 space-y-5 overflow-y-auto">
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "PO Reference", value: inspection.poId },
                { label: "Product", value: inspection.product },
                { label: "Vendor", value: inspection.vendor },
                { label: "Inspector", value: inspection.inspector },
                { label: "Date", value: inspection.date },
                { label: "Warehouse", value: inspection.warehouse },
              ].map(f => (
                <div key={f.label}>
                  <p className="text-xs text-gray-500 mb-1">{f.label}</p>
                  <p className="text-sm font-medium text-gray-900">{f.value}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-4 bg-gray-50 rounded-lg p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">{inspection.qtyReceived}</p>
                <p className="text-xs text-gray-500">Received</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">{inspection.qtyPassed}</p>
                <p className="text-xs text-gray-500">Passed</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-red-600">{inspection.qtyFailed}</p>
                <p className="text-xs text-gray-500">Failed</p>
              </div>
            </div>
            {inspection.qtyFailed > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-sm font-medium text-red-800">Defect Type</p>
                <p className="text-sm text-red-700 mt-1">{inspection.defectType}</p>
              </div>
            )}
          </div>
          <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
            {inspection.status === "Failed" && (
              <button onClick={onClose} className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 text-sm">Raise Claim</button>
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
          <h2 className="text-lg font-semibold text-gray-900">New QC Inspection</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X className="size-5 text-gray-500" /></button>
        </div>
        <div className="p-6 space-y-5 overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Purchase Order <span className="text-red-500">*</span></label>
              <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Select PO...</option>
                <option>PO-2024-001</option>
                <option>PO-2024-002</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Product</label>
              <input className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Auto-filled from PO" disabled />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Qty Received</label>
              <input type="number" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="0" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Inspection Date</label>
              <input type="date" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">QC Checklist</h3>
            <div className="space-y-2.5">
              {checklistItems.map((item, i) => (
                <label key={i} className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={checks[i]}
                    onChange={() => setChecks(c => c.map((v, j) => j === i ? !v : v))}
                    className="mt-0.5 size-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className={`text-sm ${checks[i] ? "text-gray-400 line-through" : "text-gray-700"}`}>{item}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Qty Passed</label>
              <input type="number" value={qtyPass} onChange={e => setQtyPass(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Qty Failed</label>
              <input type="number" value={qtyFail} onChange={e => setQtyFail(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Defect Notes</label>
              <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={2} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Describe any defects found..." />
            </div>
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
          <button onClick={onClose} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">Cancel</button>
          <button onClick={onClose} className="px-4 py-2 border border-red-500 text-red-600 rounded-lg hover:bg-red-50 text-sm">Mark as Failed</button>
          <button onClick={onClose} className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm">Mark as Passed</button>
        </div>
      </div>
    </div>
  );
}

export function QualityControlPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [modal, setModal] = useState<"new" | "view" | null>(null);
  const [selected, setSelected] = useState<typeof inspections[0] | null>(null);

  const filtered = inspections.filter(i =>
    (statusFilter === "All" || i.status === statusFilter) &&
    (i.id.toLowerCase().includes(search.toLowerCase()) || i.product.toLowerCase().includes(search.toLowerCase()) || i.vendor.toLowerCase().includes(search.toLowerCase()))
  );

  const passRate = Math.round((inspections.filter(i => i.status === "Passed").length / inspections.length) * 100);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Quality Control</h1>
          <p className="text-sm text-gray-500 mt-1">Inspect incoming goods and manage quality reports.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm transition-colors">
            <Download className="size-4" /> Export
          </button>
          <button onClick={() => setModal("new")} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm transition-colors">
            <Plus className="size-4" /> New Inspection
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Inspections", value: inspections.length, color: "text-blue-600" },
          { label: "Pass Rate", value: `${passRate}%`, color: "text-green-600" },
          { label: "Failed", value: inspections.filter(i => i.status === "Failed").length, color: "text-red-600" },
          { label: "In Progress", value: inspections.filter(i => i.status === "In Progress").length, color: "text-yellow-600" },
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
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by ID, product, vendor..." className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option>All</option>
          <option>Passed</option>
          <option>Conditional Pass</option>
          <option>Failed</option>
          <option>In Progress</option>
        </select>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {["QC ID", "PO Reference", "Product", "Vendor", "Inspector", "Date", "Received", "Passed", "Failed", "Pass Rate", "Status", "Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(insp => {
              const rate = insp.qtyReceived > 0 ? Math.round((insp.qtyPassed / insp.qtyReceived) * 100) : 0;
              return (
                <tr key={insp.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-blue-600">{insp.id}</td>
                  <td className="px-4 py-3 text-sm text-blue-500">{insp.poId}</td>
                  <td className="px-4 py-3 text-sm text-gray-900 max-w-32 truncate">{insp.product}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{insp.vendor}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{insp.inspector}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{insp.date}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">{insp.qtyReceived}</td>
                  <td className="px-4 py-3 text-sm font-medium text-green-700">{insp.qtyPassed}</td>
                  <td className="px-4 py-3 text-sm font-medium text-red-600">{insp.qtyFailed}</td>
                  <td className="px-4 py-3">
                    {insp.status !== "In Progress" ? (
                      <div className="flex items-center gap-2">
                        <div className="w-14 h-1.5 bg-gray-200 rounded-full">
                          <div className={`h-1.5 rounded-full ${rate >= 90 ? "bg-green-500" : rate >= 70 ? "bg-yellow-500" : "bg-red-500"}`} style={{ width: `${rate}%` }} />
                        </div>
                        <span className="text-xs text-gray-600">{rate}%</span>
                      </div>
                    ) : (
                      <span className="text-xs text-gray-400">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={insp.status} /></td>
                  <td className="px-4 py-3">
                    <button onClick={() => { setSelected(insp); setModal("view"); }} className="p-1.5 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700 transition-colors"><Eye className="size-4" /></button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {modal === "new" && <InspectionModal onClose={() => setModal(null)} />}
      {modal === "view" && selected && <InspectionModal inspection={selected} onClose={() => setModal(null)} />}
    </div>
  );
}
