import { useState } from "react";
import { Search, Plus, Download, Eye, X, CreditCard, CheckCircle, Clock, XCircle, AlertCircle, DollarSign, TrendingUp } from "lucide-react";

const invoices = [
  { id: "INV-2024-001", orderId: "ORD-2024-342", customer: "Acme Corporation", date: "2024-02-06", dueDate: "2024-03-07", subtotal: 48000, tax: 8640, total: 56640, paid: 56640, balance: 0, status: "Paid", paymentMethod: "Bank Transfer" },
  { id: "INV-2024-002", orderId: "ORD-2024-341", customer: "TechStart Inc.", date: "2024-02-05", dueDate: "2024-03-06", subtotal: 24500, tax: 4410, total: 28910, paid: 0, balance: 28910, status: "Unpaid", paymentMethod: "" },
  { id: "INV-2024-003", orderId: "ORD-2024-340", customer: "Global Traders LLC", date: "2024-02-04", dueDate: "2024-03-05", subtotal: 82000, tax: 14760, total: 96760, paid: 50000, balance: 46760, status: "Partial", paymentMethod: "Cheque" },
  { id: "INV-2024-004", orderId: "ORD-2024-339", customer: "Metro Supplies Co.", date: "2024-02-03", dueDate: "2024-02-10", subtotal: 12000, tax: 2160, total: 14160, paid: 0, balance: 14160, status: "Overdue", paymentMethod: "" },
  { id: "INV-2024-005", orderId: "ORD-2024-338", customer: "Prime Retail Group", date: "2024-02-02", dueDate: "2024-03-03", subtotal: 145000, tax: 26100, total: 171100, paid: 171100, balance: 0, status: "Paid", paymentMethod: "Online" },
  { id: "INV-2024-006", orderId: "ORD-2024-337", customer: "Sunrise Wholesale", date: "2024-02-01", dueDate: "2024-03-02", subtotal: 31500, tax: 5670, total: 37170, paid: 0, balance: 37170, status: "Unpaid", paymentMethod: "" },
];

const statusConfig: Record<string, { color: string; icon: React.ElementType }> = {
  Paid: { color: "bg-green-100 text-green-700", icon: CheckCircle },
  Partial: { color: "bg-yellow-100 text-yellow-700", icon: AlertCircle },
  Unpaid: { color: "bg-gray-100 text-gray-600", icon: Clock },
  Overdue: { color: "bg-red-100 text-red-700", icon: XCircle },
};

function StatusBadge({ status }: { status: string }) {
  const cfg = statusConfig[status] || statusConfig.Unpaid;
  const Icon = cfg.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cfg.color}`}>
      <Icon className="size-3" />
      {status}
    </span>
  );
}

function RecordPaymentModal({ invoice, onClose }: { invoice: typeof invoices[0]; onClose: () => void }) {
  const [amount, setAmount] = useState(invoice.balance.toString());
  const [method, setMethod] = useState("Bank Transfer");
  const [date, setDate] = useState("2024-02-07");
  const [ref, setRef] = useState("");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Record Payment</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X className="size-5 text-gray-500" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="bg-gray-50 rounded-lg p-4 space-y-2">
            <div className="flex justify-between text-sm"><span className="text-gray-500">Invoice</span><span className="font-medium text-gray-900">{invoice.id}</span></div>
            <div className="flex justify-between text-sm"><span className="text-gray-500">Customer</span><span className="font-medium text-gray-900">{invoice.customer}</span></div>
            <div className="flex justify-between text-sm"><span className="text-gray-500">Invoice Total</span><span className="font-medium text-gray-900">${invoice.total.toLocaleString()}</span></div>
            <div className="flex justify-between text-sm"><span className="text-gray-500">Balance Due</span><span className="font-semibold text-red-600">${invoice.balance.toLocaleString()}</span></div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Amount <span className="text-red-500">*</span></label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">$</span>
              <input type="number" value={amount} onChange={e => setAmount(e.target.value)} className="w-full border border-gray-300 rounded-lg pl-7 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Payment Method</label>
            <select value={method} onChange={e => setMethod(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              {["Bank Transfer", "Cheque", "Online", "Cash", "Credit Card"].map(m => <option key={m}>{m}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Payment Date</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Reference / Transaction ID</label>
            <input value={ref} onChange={e => setRef(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="TXN-XXXX" />
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
          <button onClick={onClose} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">Cancel</button>
          <button onClick={onClose} className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"><CheckCircle className="size-4" /> Record Payment</button>
        </div>
      </div>
    </div>
  );
}

function InvoiceDetailModal({ invoice, onClose }: { invoice: typeof invoices[0]; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">{invoice.id}</h2>
            <p className="text-sm text-gray-500">Invoice Details</p>
          </div>
          <div className="flex items-center gap-3">
            <StatusBadge status={invoice.status} />
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X className="size-5 text-gray-500" /></button>
          </div>
        </div>
        <div className="p-6 space-y-5 overflow-y-auto">
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Customer", value: invoice.customer },
              { label: "Order Ref", value: invoice.orderId },
              { label: "Issue Date", value: invoice.date },
              { label: "Due Date", value: invoice.dueDate },
              { label: "Payment Method", value: invoice.paymentMethod || "—" },
            ].map(f => (
              <div key={f.label}>
                <p className="text-xs text-gray-500 mb-1">{f.label}</p>
                <p className="text-sm font-medium text-gray-900">{f.value}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-4 bg-gray-50 rounded-lg p-5">
            <div className="text-center">
              <p className="text-xs text-gray-500 mb-1">Invoice Total</p>
              <p className="text-xl font-bold text-gray-900">${invoice.total.toLocaleString()}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-500 mb-1">Amount Paid</p>
              <p className="text-xl font-bold text-green-600">${invoice.paid.toLocaleString()}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-500 mb-1">Balance Due</p>
              <p className={`text-xl font-bold ${invoice.balance > 0 ? "text-red-600" : "text-green-600"}`}>${invoice.balance.toLocaleString()}</p>
            </div>
          </div>
          {invoice.status !== "Paid" && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 flex items-center gap-2">
              <AlertCircle className="size-4 text-yellow-600 flex-shrink-0" />
              <p className="text-sm text-yellow-800">Balance of <strong>${invoice.balance.toLocaleString()}</strong> is due by {invoice.dueDate}</p>
            </div>
          )}
        </div>
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
          {invoice.balance > 0 && <button onClick={onClose} className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"><CreditCard className="size-4" /> Record Payment</button>}
          <button onClick={onClose} className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm"><Download className="size-4" /> Download PDF</button>
          <button onClick={onClose} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">Close</button>
        </div>
      </div>
    </div>
  );
}

export function BillingPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [modal, setModal] = useState<"detail" | "payment" | null>(null);
  const [selected, setSelected] = useState<typeof invoices[0] | null>(null);

  const filtered = invoices.filter(i =>
    (statusFilter === "All" || i.status === statusFilter) &&
    (i.id.toLowerCase().includes(search.toLowerCase()) || i.customer.toLowerCase().includes(search.toLowerCase()) || i.orderId.toLowerCase().includes(search.toLowerCase()))
  );

  const totalRevenue = invoices.reduce((s, i) => s + i.total, 0);
  const totalCollected = invoices.reduce((s, i) => s + i.paid, 0);
  const totalOutstanding = invoices.reduce((s, i) => s + i.balance, 0);
  const overdue = invoices.filter(i => i.status === "Overdue").length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Billing & Payments</h1>
          <p className="text-sm text-gray-500 mt-1">Track invoices, payments, and receivables.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm transition-colors">
            <Download className="size-4" /> Export
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm transition-colors">
            <Plus className="size-4" /> Create Invoice
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Invoiced", value: `$${(totalRevenue / 1000).toFixed(0)}K`, color: "text-blue-600", icon: DollarSign },
          { label: "Collected", value: `$${(totalCollected / 1000).toFixed(0)}K`, color: "text-green-600", icon: CheckCircle },
          { label: "Outstanding", value: `$${(totalOutstanding / 1000).toFixed(0)}K`, color: "text-yellow-600", icon: Clock },
          { label: "Overdue", value: overdue, color: "text-red-600", icon: AlertCircle },
        ].map(card => (
          <div key={card.label} className="bg-white rounded-lg border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-gray-500">{card.label}</p>
              <card.icon className={`size-5 ${card.color}`} />
            </div>
            <p className={`text-2xl font-semibold ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>

      {overdue > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
          <AlertCircle className="size-5 text-red-600 flex-shrink-0" />
          <p className="text-sm text-red-800"><strong>{overdue} invoice(s)</strong> are overdue. Follow up with customers immediately.</p>
          <button className="ml-auto text-sm text-red-700 font-medium hover:underline">View Overdue</button>
        </div>
      )}

      <div className="bg-white rounded-lg border border-gray-200 p-4 flex items-center gap-4">
        <div className="relative flex-1 min-w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search invoice, order, customer..." className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option>All</option>
          <option>Paid</option>
          <option>Partial</option>
          <option>Unpaid</option>
          <option>Overdue</option>
        </select>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {["Invoice No.", "Order Ref", "Customer", "Date", "Due Date", "Total", "Paid", "Balance", "Status", "Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(inv => (
              <tr key={inv.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-sm font-medium text-blue-600">{inv.id}</td>
                <td className="px-4 py-3 text-sm text-blue-500">{inv.orderId}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{inv.customer}</td>
                <td className="px-4 py-3 text-sm text-gray-500">{inv.date}</td>
                <td className={`px-4 py-3 text-sm ${inv.status === "Overdue" ? "text-red-600 font-medium" : "text-gray-500"}`}>{inv.dueDate}</td>
                <td className="px-4 py-3 text-sm font-semibold text-gray-900">${inv.total.toLocaleString()}</td>
                <td className="px-4 py-3 text-sm text-green-700">${inv.paid.toLocaleString()}</td>
                <td className={`px-4 py-3 text-sm font-medium ${inv.balance > 0 ? "text-red-600" : "text-gray-400"}`}>${inv.balance.toLocaleString()}</td>
                <td className="px-4 py-3"><StatusBadge status={inv.status} /></td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button onClick={() => { setSelected(inv); setModal("detail"); }} className="p-1.5 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700 transition-colors"><Eye className="size-4" /></button>
                    {inv.balance > 0 && (
                      <button onClick={() => { setSelected(inv); setModal("payment"); }} className="p-1.5 hover:bg-green-50 rounded text-gray-500 hover:text-green-600 transition-colors"><CreditCard className="size-4" /></button>
                    )}
                    <button className="p-1.5 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700 transition-colors"><Download className="size-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal === "detail" && selected && <InvoiceDetailModal invoice={selected} onClose={() => setModal(null)} />}
      {modal === "payment" && selected && <RecordPaymentModal invoice={selected} onClose={() => setModal(null)} />}
    </div>
  );
}
