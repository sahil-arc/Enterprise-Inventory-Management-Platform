import { useState } from "react";
import { Search, Plus, Download, Eye, X, Truck, CheckCircle, Clock, XCircle, AlertCircle, Package, MapPin, RefreshCw } from "lucide-react";

const dispatches = [
  { id: "DSP-2024-001", orderId: "ORD-2024-342", customer: "Acme Corporation", courier: "FedEx", trackingNo: "FX9876543210", weight: "12.5 kg", packages: 3, pickupDate: "2024-02-06", estimatedDelivery: "2024-02-08", status: "In Transit", warehouse: "Main DC", address: "100 Acme Blvd, New York, NY 10001" },
  { id: "DSP-2024-002", orderId: "ORD-2024-341", customer: "TechStart Inc.", courier: "DHL", trackingNo: "DH1234567890", weight: "8.2 kg", packages: 1, pickupDate: "2024-02-05", estimatedDelivery: "2024-02-07", status: "Delivered", warehouse: "West Coast Hub", address: "200 Tech Ave, San Francisco, CA 94105" },
  { id: "DSP-2024-003", orderId: "ORD-2024-340", customer: "Global Traders LLC", courier: "UPS", trackingNo: "", weight: "25.0 kg", packages: 6, pickupDate: "2024-02-06", estimatedDelivery: "2024-02-09", status: "Ready for Pickup", warehouse: "Main DC", address: "300 Trade St, Chicago, IL 60601" },
  { id: "DSP-2024-004", orderId: "ORD-2024-339", customer: "Metro Supplies Co.", courier: "FedEx", trackingNo: "FX1122334455", weight: "5.8 kg", packages: 2, pickupDate: "2024-02-04", estimatedDelivery: "2024-02-06", status: "Delivered", warehouse: "South FC", address: "400 Metro Rd, Houston, TX 77001" },
  { id: "DSP-2024-005", orderId: "ORD-2024-338", customer: "Prime Retail Group", courier: "BlueDart", trackingNo: "BD9988776655", weight: "32.0 kg", packages: 8, pickupDate: "2024-02-07", estimatedDelivery: "2024-02-10", status: "Pending Pickup", warehouse: "Main DC", address: "500 Prime Plaza, Miami, FL 33101" },
  { id: "DSP-2024-006", orderId: "ORD-2024-337", customer: "Sunrise Wholesale", courier: "DHL", trackingNo: "DH9876543211", weight: "15.3 kg", packages: 4, pickupDate: "2024-02-03", estimatedDelivery: "2024-02-05", status: "Returned", warehouse: "West Coast Hub", address: "600 Sun Blvd, Seattle, WA 98101" },
];

const statusConfig: Record<string, { color: string; icon: React.ElementType }> = {
  "Delivered": { color: "bg-green-100 text-green-700", icon: CheckCircle },
  "In Transit": { color: "bg-blue-100 text-blue-700", icon: Truck },
  "Ready for Pickup": { color: "bg-teal-100 text-teal-700", icon: Package },
  "Pending Pickup": { color: "bg-yellow-100 text-yellow-700", icon: Clock },
  "Returned": { color: "bg-red-100 text-red-700", icon: XCircle },
  "Failed": { color: "bg-red-100 text-red-700", icon: XCircle },
};

function StatusBadge({ status }: { status: string }) {
  const cfg = statusConfig[status] || { color: "bg-gray-100 text-gray-600", icon: Clock };
  const Icon = cfg.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cfg.color}`}>
      <Icon className="size-3" />
      {status}
    </span>
  );
}

const courierColors: Record<string, string> = {
  FedEx: "bg-purple-100 text-purple-700",
  DHL: "bg-yellow-100 text-yellow-800",
  UPS: "bg-orange-100 text-orange-700",
  BlueDart: "bg-blue-100 text-blue-700",
};

function DispatchModal({ dispatch, onClose }: { dispatch?: typeof dispatches[0]; onClose: () => void }) {
  const [courier, setCourier] = useState("FedEx");
  const [weight, setWeight] = useState("");
  const [packages, setPackages] = useState("1");

  if (dispatch) {
    const steps = [
      { label: "Order Confirmed", done: true, date: dispatch.pickupDate },
      { label: "Packed & Ready", done: true, date: dispatch.pickupDate },
      { label: "Courier Picked Up", done: dispatch.status !== "Pending Pickup" && dispatch.status !== "Ready for Pickup", date: dispatch.pickupDate },
      { label: "In Transit", done: ["Delivered", "Returned"].includes(dispatch.status), date: "" },
      { label: "Delivered", done: dispatch.status === "Delivered", date: dispatch.status === "Delivered" ? dispatch.estimatedDelivery : "" },
    ];
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-xl mx-4">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">{dispatch.id}</h2>
              <p className="text-sm text-gray-500">Dispatch Details & Tracking</p>
            </div>
            <div className="flex items-center gap-3">
              <StatusBadge status={dispatch.status} />
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X className="size-5 text-gray-500" /></button>
            </div>
          </div>
          <div className="p-6 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Order", value: dispatch.orderId },
                { label: "Customer", value: dispatch.customer },
                { label: "Courier", value: dispatch.courier },
                { label: "Tracking No.", value: dispatch.trackingNo || "—" },
                { label: "Weight", value: dispatch.weight },
                { label: "Packages", value: dispatch.packages },
                { label: "Pickup Date", value: dispatch.pickupDate },
                { label: "Est. Delivery", value: dispatch.estimatedDelivery },
              ].map(f => (
                <div key={f.label}>
                  <p className="text-xs text-gray-500 mb-1">{f.label}</p>
                  <p className="text-sm font-medium text-gray-900">{f.value}</p>
                </div>
              ))}
            </div>
            <div className="flex items-start gap-2 bg-gray-50 rounded-lg p-3">
              <MapPin className="size-4 text-gray-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-gray-700">{dispatch.address}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Tracking Timeline</h3>
              <div className="relative">
                {steps.map((step, i) => (
                  <div key={i} className="flex items-start gap-4 mb-4">
                    <div className="flex flex-col items-center">
                      <div className={`size-8 rounded-full flex items-center justify-center ${step.done ? "bg-green-100" : "bg-gray-100"}`}>
                        {step.done ? <CheckCircle className="size-4 text-green-600" /> : <Clock className="size-4 text-gray-400" />}
                      </div>
                      {i < steps.length - 1 && <div className={`w-0.5 h-6 mt-1 ${step.done ? "bg-green-300" : "bg-gray-200"}`} />}
                    </div>
                    <div className="pt-1">
                      <p className={`text-sm font-medium ${step.done ? "text-gray-900" : "text-gray-400"}`}>{step.label}</p>
                      {step.date && <p className="text-xs text-gray-500">{step.date}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
            {dispatch.trackingNo && (
              <button onClick={onClose} className="flex items-center gap-2 px-4 py-2 border border-blue-300 text-blue-600 rounded-lg hover:bg-blue-50 text-sm"><RefreshCw className="size-4" /> Refresh Tracking</button>
            )}
            <button onClick={onClose} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">Close</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg mx-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Create Dispatch</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X className="size-5 text-gray-500" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Sales Order <span className="text-red-500">*</span></label>
              <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Select order...</option>
                <option>ORD-2024-338 — Prime Retail Group</option>
                <option>ORD-2024-340 — Global Traders LLC</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Courier Partner</label>
              <select value={courier} onChange={e => setCourier(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                {["FedEx", "DHL", "UPS", "BlueDart", "Other"].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">No. of Packages</label>
              <input type="number" value={packages} onChange={e => setPackages(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Total Weight (kg)</label>
              <input type="number" value={weight} onChange={e => setWeight(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="0.0" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Pickup Date</label>
              <input type="date" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Tracking Number</label>
              <input className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Optional" />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Delivery Address</label>
              <input className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Auto-filled from order" />
            </div>
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
          <button onClick={onClose} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">Cancel</button>
          <button onClick={onClose} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"><Truck className="size-4" /> Create Dispatch</button>
        </div>
      </div>
    </div>
  );
}

export function DispatchPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [modal, setModal] = useState<"new" | "view" | null>(null);
  const [selected, setSelected] = useState<typeof dispatches[0] | null>(null);

  const filtered = dispatches.filter(d =>
    (statusFilter === "All" || d.status === statusFilter) &&
    (d.id.toLowerCase().includes(search.toLowerCase()) || d.customer.toLowerCase().includes(search.toLowerCase()) || d.orderId.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Dispatch & Courier</h1>
          <p className="text-sm text-gray-500 mt-1">Manage shipment dispatch, courier assignments, and tracking.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm transition-colors">
            <Download className="size-4" /> Export
          </button>
          <button onClick={() => setModal("new")} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm transition-colors">
            <Plus className="size-4" /> Create Dispatch
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Dispatches", value: dispatches.length, color: "text-blue-600" },
          { label: "In Transit", value: dispatches.filter(d => d.status === "In Transit").length, color: "text-blue-500" },
          { label: "Delivered", value: dispatches.filter(d => d.status === "Delivered").length, color: "text-green-600" },
          { label: "Pending Pickup", value: dispatches.filter(d => ["Pending Pickup", "Ready for Pickup"].includes(d.status)).length, color: "text-yellow-600" },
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
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search dispatch ID, order, customer..." className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option>All</option>
          <option>Pending Pickup</option>
          <option>Ready for Pickup</option>
          <option>In Transit</option>
          <option>Delivered</option>
          <option>Returned</option>
        </select>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {["Dispatch ID", "Order", "Customer", "Courier", "Tracking No.", "Packages", "Weight", "Pickup", "Est. Delivery", "Status", "Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(d => (
              <tr key={d.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-sm font-medium text-blue-600">{d.id}</td>
                <td className="px-4 py-3 text-sm text-blue-500">{d.orderId}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{d.customer}</td>
                <td className="px-4 py-3"><span className={`text-xs font-medium px-2 py-0.5 rounded ${courierColors[d.courier] || "bg-gray-100 text-gray-700"}`}>{d.courier}</span></td>
                <td className="px-4 py-3 text-xs font-mono text-gray-500">{d.trackingNo || "—"}</td>
                <td className="px-4 py-3 text-sm text-gray-700">{d.packages}</td>
                <td className="px-4 py-3 text-sm text-gray-700">{d.weight}</td>
                <td className="px-4 py-3 text-sm text-gray-500">{d.pickupDate}</td>
                <td className="px-4 py-3 text-sm text-gray-500">{d.estimatedDelivery}</td>
                <td className="px-4 py-3"><StatusBadge status={d.status} /></td>
                <td className="px-4 py-3">
                  <button onClick={() => { setSelected(d); setModal("view"); }} className="p-1.5 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700 transition-colors"><Eye className="size-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal === "new" && <DispatchModal onClose={() => setModal(null)} />}
      {modal === "view" && selected && <DispatchModal dispatch={selected} onClose={() => setModal(null)} />}
    </div>
  );
}
