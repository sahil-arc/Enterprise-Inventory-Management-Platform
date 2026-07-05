import { useState } from "react";
import { Search, Plus, Download, Eye, X, Ship, CheckCircle, Clock, XCircle, AlertCircle, MapPin, RefreshCw, Package, Truck } from "lucide-react";

const shipments = [
  { id: "SHP-2024-001", orderId: "ORD-2024-342", customer: "Acme Corporation", origin: "New York, NY", destination: "Boston, MA", carrier: "FedEx Freight", trackingNo: "FX-FREIGHT-001", dispatchedOn: "2024-02-06", estimatedArrival: "2024-02-08", actualArrival: "", mode: "Road", status: "In Transit", currentLocation: "Providence, RI" },
  { id: "SHP-2024-002", orderId: "ORD-2024-341", customer: "TechStart Inc.", origin: "Los Angeles, CA", destination: "San Francisco, CA", carrier: "UPS Ground", trackingNo: "UPS-GND-002", dispatchedOn: "2024-02-05", estimatedArrival: "2024-02-07", actualArrival: "2024-02-07", mode: "Road", status: "Delivered", currentLocation: "San Francisco, CA" },
  { id: "SHP-2024-003", orderId: "ORD-2024-340", customer: "Global Traders LLC", origin: "Chicago, IL", destination: "Detroit, MI", carrier: "DHL Express", trackingNo: "DH-EXP-003", dispatchedOn: "2024-02-04", estimatedArrival: "2024-02-05", actualArrival: "", mode: "Road", status: "Delayed", currentLocation: "Indianapolis, IN" },
  { id: "SHP-2024-004", orderId: "ORD-2024-339", customer: "Metro Supplies Co.", origin: "Houston, TX", destination: "Dallas, TX", carrier: "BlueDart", trackingNo: "BD-004", dispatchedOn: "2024-02-03", estimatedArrival: "2024-02-04", actualArrival: "2024-02-04", mode: "Road", status: "Delivered", currentLocation: "Dallas, TX" },
  { id: "SHP-2024-005", orderId: "ORD-2024-338", customer: "Prime Retail Group", origin: "Miami, FL", destination: "Orlando, FL", carrier: "FedEx Freight", trackingNo: "", dispatchedOn: "2024-02-07", estimatedArrival: "2024-02-09", actualArrival: "", mode: "Air", status: "Pending", currentLocation: "Miami, FL" },
  { id: "SHP-2024-006", orderId: "ORD-2024-337", customer: "Sunrise Wholesale", origin: "Seattle, WA", destination: "Portland, OR", carrier: "UPS Ground", trackingNo: "UPS-GND-006", dispatchedOn: "2024-02-02", estimatedArrival: "2024-02-04", actualArrival: "", mode: "Road", status: "Exception", currentLocation: "Tacoma, WA" },
];

const statusConfig: Record<string, { color: string; icon: React.ElementType }> = {
  Delivered: { color: "bg-green-100 text-green-700", icon: CheckCircle },
  "In Transit": { color: "bg-blue-100 text-blue-700", icon: Truck },
  Delayed: { color: "bg-red-100 text-red-700", icon: AlertCircle },
  Exception: { color: "bg-orange-100 text-orange-700", icon: XCircle },
  Pending: { color: "bg-gray-100 text-gray-600", icon: Clock },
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

const modeColors: Record<string, string> = {
  Road: "bg-blue-50 text-blue-700",
  Air: "bg-sky-50 text-sky-700",
  Sea: "bg-teal-50 text-teal-700",
  Rail: "bg-indigo-50 text-indigo-700",
};

function ShipmentDetailModal({ shipment, onClose }: { shipment: typeof shipments[0]; onClose: () => void }) {
  const events = [
    { location: shipment.origin, event: "Shipment Dispatched", date: shipment.dispatchedOn, done: true },
    { location: "En Route", event: "Out for Delivery", date: "", done: ["In Transit", "Delayed", "Delivered"].includes(shipment.status) },
    { location: shipment.currentLocation, event: shipment.status === "Delayed" ? "Delay Reported" : shipment.status === "Exception" ? "Exception Raised" : "Current Location Update", date: "", done: shipment.status !== "Pending" },
    { location: shipment.destination, event: "Delivered", date: shipment.actualArrival || "", done: shipment.status === "Delivered" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-xl mx-4 max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">{shipment.id}</h2>
            <p className="text-sm text-gray-500">Shipment Tracking</p>
          </div>
          <div className="flex items-center gap-3">
            <StatusBadge status={shipment.status} />
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X className="size-5 text-gray-500" /></button>
          </div>
        </div>
        <div className="p-6 space-y-5 overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Order", value: shipment.orderId },
              { label: "Customer", value: shipment.customer },
              { label: "Carrier", value: shipment.carrier },
              { label: "Tracking No.", value: shipment.trackingNo || "—" },
              { label: "Mode", value: shipment.mode },
              { label: "Dispatched On", value: shipment.dispatchedOn },
              { label: "Est. Arrival", value: shipment.estimatedArrival },
              { label: "Actual Arrival", value: shipment.actualArrival || "—" },
            ].map(f => (
              <div key={f.label}>
                <p className="text-xs text-gray-500 mb-1">{f.label}</p>
                <p className="text-sm font-medium text-gray-900">{f.value}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4 bg-gray-50 rounded-lg p-4">
            <div className="flex-1">
              <p className="text-xs text-gray-500 mb-1">Origin</p>
              <p className="text-sm font-semibold text-gray-900 flex items-center gap-1"><MapPin className="size-3 text-green-600" />{shipment.origin}</p>
            </div>
            <div className="flex-1 text-center">
              <div className="flex items-center gap-1">
                <div className="flex-1 h-0.5 bg-gray-300" />
                <Truck className="size-4 text-blue-600" />
                <div className="flex-1 h-0.5 bg-gray-300" />
              </div>
            </div>
            <div className="flex-1 text-right">
              <p className="text-xs text-gray-500 mb-1">Destination</p>
              <p className="text-sm font-semibold text-gray-900 flex items-center justify-end gap-1"><MapPin className="size-3 text-red-600" />{shipment.destination}</p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Tracking Events</h3>
            <div className="space-y-3">
              {events.map((evt, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className={`mt-0.5 size-7 rounded-full flex items-center justify-center flex-shrink-0 ${evt.done ? "bg-green-100" : "bg-gray-100"}`}>
                    {evt.done ? <CheckCircle className="size-4 text-green-600" /> : <Clock className="size-4 text-gray-400" />}
                  </div>
                  <div>
                    <p className={`text-sm font-medium ${evt.done ? "text-gray-900" : "text-gray-400"}`}>{evt.event}</p>
                    <p className="text-xs text-gray-500">{evt.location}{evt.date ? ` · ${evt.date}` : ""}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {(shipment.status === "Delayed" || shipment.status === "Exception") && (
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
              <p className="text-sm font-medium text-orange-800 mb-1">Action Required</p>
              <p className="text-sm text-orange-700">This shipment requires attention. Contact the carrier to resolve the issue.</p>
            </div>
          )}
        </div>
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
          {shipment.trackingNo && (
            <button onClick={onClose} className="flex items-center gap-2 px-4 py-2 border border-blue-300 text-blue-600 rounded-lg hover:bg-blue-50 text-sm"><RefreshCw className="size-4" /> Refresh</button>
          )}
          <button onClick={onClose} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">Close</button>
        </div>
      </div>
    </div>
  );
}

export function ShipmentsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [modeFilter, setModeFilter] = useState("All");
  const [selected, setSelected] = useState<typeof shipments[0] | null>(null);

  const filtered = shipments.filter(s =>
    (statusFilter === "All" || s.status === statusFilter) &&
    (modeFilter === "All" || s.mode === modeFilter) &&
    (s.id.toLowerCase().includes(search.toLowerCase()) || s.customer.toLowerCase().includes(search.toLowerCase()) || s.orderId.toLowerCase().includes(search.toLowerCase()))
  );

  const issues = shipments.filter(s => ["Delayed", "Exception"].includes(s.status)).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Shipments</h1>
          <p className="text-sm text-gray-500 mt-1">Track all outbound shipments and delivery status.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-blue-300 text-blue-600 rounded-lg hover:bg-blue-50 text-sm transition-colors">
            <RefreshCw className="size-4" /> Refresh All
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm transition-colors">
            <Download className="size-4" /> Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Shipments", value: shipments.length, color: "text-blue-600" },
          { label: "In Transit", value: shipments.filter(s => s.status === "In Transit").length, color: "text-blue-500" },
          { label: "Delivered", value: shipments.filter(s => s.status === "Delivered").length, color: "text-green-600" },
          { label: "Issues", value: issues, color: "text-red-600" },
        ].map(card => (
          <div key={card.label} className="bg-white rounded-lg border border-gray-200 p-5">
            <p className="text-sm text-gray-500">{card.label}</p>
            <p className={`text-2xl font-semibold mt-1 ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>

      {issues > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex items-center gap-3">
          <AlertCircle className="size-5 text-orange-600 flex-shrink-0" />
          <p className="text-sm text-orange-800"><strong>{issues} shipment(s)</strong> have delays or exceptions that need attention.</p>
          <button onClick={() => setStatusFilter("Delayed")} className="ml-auto text-sm text-orange-700 font-medium hover:underline">View Issues</button>
        </div>
      )}

      <div className="bg-white rounded-lg border border-gray-200 p-4 flex items-center gap-4">
        <div className="relative flex-1 min-w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search shipment, order, customer..." className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option>All</option>
          <option>Pending</option>
          <option>In Transit</option>
          <option>Delivered</option>
          <option>Delayed</option>
          <option>Exception</option>
        </select>
        <select value={modeFilter} onChange={e => setModeFilter(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option>All</option>
          <option>Road</option>
          <option>Air</option>
          <option>Sea</option>
          <option>Rail</option>
        </select>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {["Shipment ID", "Order", "Customer", "Origin → Destination", "Carrier", "Mode", "Dispatched", "Est. Arrival", "Current Location", "Status", "Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(s => (
              <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-sm font-medium text-blue-600">{s.id}</td>
                <td className="px-4 py-3 text-sm text-blue-500">{s.orderId}</td>
                <td className="px-4 py-3 text-sm text-gray-900 max-w-32 truncate">{s.customer}</td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  <span className="flex items-center gap-1 whitespace-nowrap">
                    <MapPin className="size-3 text-green-500" />{s.origin.split(",")[0]}
                    <span className="text-gray-400 mx-1">→</span>
                    <MapPin className="size-3 text-red-500" />{s.destination.split(",")[0]}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">{s.carrier}</td>
                <td className="px-4 py-3"><span className={`text-xs font-medium px-2 py-0.5 rounded-full ${modeColors[s.mode]}`}>{s.mode}</span></td>
                <td className="px-4 py-3 text-sm text-gray-500">{s.dispatchedOn}</td>
                <td className="px-4 py-3 text-sm text-gray-500">{s.estimatedArrival}</td>
                <td className="px-4 py-3 text-sm text-gray-500 max-w-28 truncate">{s.currentLocation}</td>
                <td className="px-4 py-3"><StatusBadge status={s.status} /></td>
                <td className="px-4 py-3">
                  <button onClick={() => setSelected(s)} className="p-1.5 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700 transition-colors"><Eye className="size-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selected && <ShipmentDetailModal shipment={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
