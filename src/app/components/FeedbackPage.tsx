import { useState } from "react";
import { Search, Plus, Download, Eye, X, MessageSquare, CheckCircle, Clock, XCircle, AlertCircle, Star, ThumbsUp, ThumbsDown } from "lucide-react";

const feedbacks = [
  { id: "FB-2024-001", type: "Claim", orderId: "ORD-2024-340", customer: "Global Traders LLC", subject: "Damaged goods received", description: "3 units of Premium Widget A received with visible packaging damage. Requesting replacement or refund.", priority: "High", status: "Open", assignedTo: "Alice Johnson", date: "2024-02-05", claimAmount: 2400, rating: null },
  { id: "FB-2024-002", type: "Feedback", orderId: "ORD-2024-342", customer: "Acme Corporation", subject: "Excellent service", description: "The order was delivered ahead of schedule. Very happy with the quality and packaging.", priority: "Low", status: "Closed", assignedTo: "Bob Williams", date: "2024-02-06", claimAmount: 0, rating: 5 },
  { id: "FB-2024-003", type: "Claim", orderId: "ORD-2024-338", customer: "Prime Retail Group", subject: "Wrong items shipped", description: "We ordered SKU-003 but received SKU-004 instead. Need to return and receive correct items.", priority: "High", status: "In Progress", assignedTo: "Carol Davis", date: "2024-02-04", claimAmount: 15000, rating: null },
  { id: "FB-2024-004", type: "Feedback", orderId: "ORD-2024-341", customer: "TechStart Inc.", subject: "Slight delay noticed", description: "Delivery was a day late, but overall quality was good. Would appreciate better communication on delays.", priority: "Medium", status: "Reviewed", assignedTo: "Alice Johnson", date: "2024-02-05", claimAmount: 0, rating: 3 },
  { id: "FB-2024-005", type: "Return", orderId: "ORD-2024-337", customer: "Sunrise Wholesale", subject: "Product not as described", description: "The specifications on the website did not match the actual product. Requesting full return.", priority: "Medium", status: "Open", assignedTo: "Bob Williams", date: "2024-02-03", claimAmount: 8500, rating: null },
  { id: "FB-2024-006", type: "Claim", orderId: "ORD-2024-339", customer: "Metro Supplies Co.", subject: "Short shipment", description: "Ordered 50 units but received only 42 units. Missing 8 units worth $1,200.", priority: "Medium", status: "In Progress", assignedTo: "Carol Davis", date: "2024-02-03", claimAmount: 1200, rating: null },
];

const statusConfig: Record<string, { color: string; icon: React.ElementType }> = {
  Open: { color: "bg-red-100 text-red-700", icon: AlertCircle },
  "In Progress": { color: "bg-yellow-100 text-yellow-700", icon: Clock },
  Reviewed: { color: "bg-blue-100 text-blue-700", icon: ThumbsUp },
  Closed: { color: "bg-green-100 text-green-700", icon: CheckCircle },
  Resolved: { color: "bg-green-100 text-green-700", icon: CheckCircle },
};

const typeColors: Record<string, string> = {
  Claim: "bg-red-100 text-red-700",
  Feedback: "bg-blue-100 text-blue-700",
  Return: "bg-orange-100 text-orange-700",
};

const priorityColors: Record<string, string> = {
  High: "bg-red-50 text-red-700 border border-red-200",
  Medium: "bg-yellow-50 text-yellow-700 border border-yellow-200",
  Low: "bg-green-50 text-green-700 border border-green-200",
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

function FeedbackDetailModal({ fb, onClose }: { fb: typeof feedbacks[0]; onClose: () => void }) {
  const [reply, setReply] = useState("");
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-xl mx-4 max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">{fb.id}</h2>
            <div className="flex items-center gap-2 mt-1">
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${typeColors[fb.type]}`}>{fb.type}</span>
              <span className={`text-xs font-medium px-2 py-0.5 rounded ${priorityColors[fb.priority]}`}>{fb.priority} Priority</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <StatusBadge status={fb.status} />
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X className="size-5 text-gray-500" /></button>
          </div>
        </div>
        <div className="p-6 space-y-5 overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Customer", value: fb.customer },
              { label: "Order", value: fb.orderId },
              { label: "Date Submitted", value: fb.date },
              { label: "Assigned To", value: fb.assignedTo },
            ].map(f => (
              <div key={f.label}>
                <p className="text-xs text-gray-500 mb-1">{f.label}</p>
                <p className="text-sm font-medium text-gray-900">{f.value}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm font-semibold text-gray-900 mb-2">{fb.subject}</p>
            <p className="text-sm text-gray-700 leading-relaxed">{fb.description}</p>
          </div>
          {fb.claimAmount > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-800">Claim Amount</p>
                <p className="text-xs text-red-600 mt-0.5">Customer is requesting compensation</p>
              </div>
              <p className="text-xl font-bold text-red-700">${fb.claimAmount.toLocaleString()}</p>
            </div>
          )}
          {fb.rating !== null && (
            <div className="flex items-center gap-2">
              <p className="text-sm text-gray-500">Customer Rating:</p>
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map(n => (
                  <Star key={n} className={`size-4 ${n <= (fb.rating || 0) ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`} />
                ))}
              </div>
              <span className="text-sm font-medium text-gray-700">{fb.rating}/5</span>
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Internal Response / Note</label>
            <textarea value={reply} onChange={e => setReply(e.target.value)} rows={3} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Write your response or resolution notes here..." />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Update Status</label>
            <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Open</option>
              <option>In Progress</option>
              <option>Reviewed</option>
              <option>Resolved</option>
              <option>Closed</option>
            </select>
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
          <button onClick={onClose} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">Cancel</button>
          {fb.type === "Claim" && fb.claimAmount > 0 && (
            <button onClick={onClose} className="px-4 py-2 border border-green-500 text-green-600 rounded-lg hover:bg-green-50 text-sm">Approve Claim</button>
          )}
          <button onClick={onClose} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">Save & Update</button>
        </div>
      </div>
    </div>
  );
}

function NewFeedbackModal({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState({ type: "Feedback", customer: "", orderId: "", subject: "", description: "", priority: "Medium" });
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg mx-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Log Feedback / Claim</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X className="size-5 text-gray-500" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Type</label>
              <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                {["Feedback", "Claim", "Return"].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Priority</label>
              <select value={form.priority} onChange={e => setForm(f => ({ ...f, priority: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                {["Low", "Medium", "High"].map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Customer</label>
              <select value={form.customer} onChange={e => setForm(f => ({ ...f, customer: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">Select customer...</option>
                <option>Acme Corporation</option>
                <option>TechStart Inc.</option>
                <option>Global Traders LLC</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Order Reference</label>
              <input value={form.orderId} onChange={e => setForm(f => ({ ...f, orderId: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="ORD-XXXX" />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Subject <span className="text-red-500">*</span></label>
              <input value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Brief subject line" />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
              <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={3} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Describe the issue or feedback in detail..." />
            </div>
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
          <button onClick={onClose} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">Cancel</button>
          <button onClick={onClose} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">Submit</button>
        </div>
      </div>
    </div>
  );
}

export function FeedbackPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [modal, setModal] = useState<"new" | "detail" | null>(null);
  const [selected, setSelected] = useState<typeof feedbacks[0] | null>(null);

  const filtered = feedbacks.filter(f =>
    (statusFilter === "All" || f.status === statusFilter) &&
    (typeFilter === "All" || f.type === typeFilter) &&
    (f.id.toLowerCase().includes(search.toLowerCase()) || f.customer.toLowerCase().includes(search.toLowerCase()) || f.subject.toLowerCase().includes(search.toLowerCase()))
  );

  const openClaims = feedbacks.filter(f => f.type === "Claim" && f.status === "Open").length;
  const totalClaimValue = feedbacks.filter(f => f.type === "Claim").reduce((s, f) => s + f.claimAmount, 0);
  const avgRating = feedbacks.filter(f => f.rating !== null).reduce((s, f) => s + (f.rating || 0), 0) / feedbacks.filter(f => f.rating !== null).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Feedback & Claims</h1>
          <p className="text-sm text-gray-500 mt-1">Manage customer feedback, claims, and returns.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm transition-colors">
            <Download className="size-4" /> Export
          </button>
          <button onClick={() => setModal("new")} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm transition-colors">
            <Plus className="size-4" /> Log Feedback
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Tickets", value: feedbacks.length, color: "text-blue-600" },
          { label: "Open Claims", value: openClaims, color: "text-red-600" },
          { label: "Claim Value", value: `$${(totalClaimValue / 1000).toFixed(1)}K`, color: "text-orange-600" },
          { label: "Avg. Rating", value: `${avgRating.toFixed(1)} / 5`, color: "text-yellow-600" },
        ].map(card => (
          <div key={card.label} className="bg-white rounded-lg border border-gray-200 p-5">
            <p className="text-sm text-gray-500">{card.label}</p>
            <p className={`text-2xl font-semibold mt-1 ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>

      {openClaims > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
          <AlertCircle className="size-5 text-red-600 flex-shrink-0" />
          <p className="text-sm text-red-800"><strong>{openClaims} open claims</strong> require review and resolution.</p>
          <button onClick={() => setTypeFilter("Claim")} className="ml-auto text-sm text-red-700 font-medium hover:underline">View Claims</button>
        </div>
      )}

      <div className="bg-white rounded-lg border border-gray-200 p-4 flex items-center gap-4">
        <div className="relative flex-1 min-w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by ID, customer, subject..." className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option>All</option>
          <option>Open</option>
          <option>In Progress</option>
          <option>Reviewed</option>
          <option>Closed</option>
        </select>
        <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option>All</option>
          <option>Feedback</option>
          <option>Claim</option>
          <option>Return</option>
        </select>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {["ID", "Type", "Customer", "Order", "Subject", "Priority", "Assigned To", "Date", "Claim Amt.", "Rating", "Status", "Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(fb => (
              <tr key={fb.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-sm font-medium text-blue-600">{fb.id}</td>
                <td className="px-4 py-3"><span className={`text-xs font-medium px-2.5 py-1 rounded-full ${typeColors[fb.type]}`}>{fb.type}</span></td>
                <td className="px-4 py-3 text-sm text-gray-900 max-w-28 truncate">{fb.customer}</td>
                <td className="px-4 py-3 text-sm text-blue-500">{fb.orderId}</td>
                <td className="px-4 py-3 text-sm text-gray-700 max-w-40 truncate">{fb.subject}</td>
                <td className="px-4 py-3"><span className={`text-xs font-medium px-2 py-0.5 rounded ${priorityColors[fb.priority]}`}>{fb.priority}</span></td>
                <td className="px-4 py-3 text-sm text-gray-700">{fb.assignedTo}</td>
                <td className="px-4 py-3 text-sm text-gray-500">{fb.date}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{fb.claimAmount > 0 ? `$${fb.claimAmount.toLocaleString()}` : "—"}</td>
                <td className="px-4 py-3">
                  {fb.rating !== null ? (
                    <div className="flex items-center gap-1">
                      <Star className="size-3.5 text-yellow-400 fill-yellow-400" />
                      <span className="text-sm text-gray-700">{fb.rating}</span>
                    </div>
                  ) : <span className="text-sm text-gray-400">—</span>}
                </td>
                <td className="px-4 py-3"><StatusBadge status={fb.status} /></td>
                <td className="px-4 py-3">
                  <button onClick={() => { setSelected(fb); setModal("detail"); }} className="p-1.5 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700 transition-colors"><Eye className="size-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal === "new" && <NewFeedbackModal onClose={() => setModal(null)} />}
      {modal === "detail" && selected && <FeedbackDetailModal fb={selected} onClose={() => setModal(null)} />}
    </div>
  );
}
