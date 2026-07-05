import { useState } from "react";
import { Package, Scan, CheckCircle, AlertCircle, Clock, User } from "lucide-react";

interface PickingTask {
  id: string;
  orderId: string;
  customer: string;
  items: number;
  pickedItems: number;
  status: "pending" | "in-progress" | "completed" | "paused";
  assignedTo: string;
  priority: "high" | "medium" | "low";
  deadline: string;
}

interface PackingTask {
  id: string;
  orderId: string;
  customer: string;
  items: number;
  status: "ready" | "packing" | "packed" | "shipped";
  packageType: string;
  weight: string;
}

const mockPickingTasks: PickingTask[] = [
  {
    id: "P-001",
    orderId: "ORD-2024-342",
    customer: "Acme Corp",
    items: 12,
    pickedItems: 8,
    status: "in-progress",
    assignedTo: "John Smith",
    priority: "high",
    deadline: "2024-02-06 14:00",
  },
  {
    id: "P-002",
    orderId: "ORD-2024-341",
    customer: "TechStart Inc",
    items: 8,
    pickedItems: 0,
    status: "pending",
    assignedTo: "Sarah Johnson",
    priority: "medium",
    deadline: "2024-02-06 16:00",
  },
  {
    id: "P-003",
    orderId: "ORD-2024-340",
    customer: "Global Traders",
    items: 15,
    pickedItems: 15,
    status: "completed",
    assignedTo: "Mike Wilson",
    priority: "high",
    deadline: "2024-02-06 12:00",
  },
];

const mockPackingTasks: PackingTask[] = [
  {
    id: "PK-001",
    orderId: "ORD-2024-340",
    customer: "Global Traders",
    items: 15,
    status: "ready",
    packageType: "Large Box",
    weight: "8.5 kg",
  },
  {
    id: "PK-002",
    orderId: "ORD-2024-339",
    customer: "Metro Supplies",
    items: 10,
    status: "packing",
    packageType: "Medium Box",
    weight: "5.2 kg",
  },
  {
    id: "PK-003",
    orderId: "ORD-2024-338",
    customer: "Prime Distributors",
    items: 20,
    status: "packed",
    packageType: "Extra Large Box",
    weight: "12.3 kg",
  },
];

export function WarehouseOpsPage() {
  const [pickingTasks, setPickingTasks] = useState<PickingTask[]>(mockPickingTasks);
  const [packingTasks, setPackingTasks] = useState<PackingTask[]>(mockPackingTasks);
  const [activeTab, setActiveTab] = useState<"picking" | "packing">("picking");
  const [scanningMode, setScanningMode] = useState(false);
  const [scannedBarcode, setScannedBarcode] = useState("");

  const activePickingTasks = pickingTasks.filter((t) => t.status === "in-progress").length;
  const pendingPickingTasks = pickingTasks.filter((t) => t.status === "pending").length;
  const completedPickingTasks = pickingTasks.filter((t) => t.status === "completed").length;

  const readyPackingTasks = packingTasks.filter((t) => t.status === "ready").length;
  const packingInProgress = packingTasks.filter((t) => t.status === "packing").length;
  const packedTasks = packingTasks.filter((t) => t.status === "packed").length;

  const handleScan = () => {
    // Simulate barcode scan
    setScanningMode(true);
    setTimeout(() => {
      setScannedBarcode("SKU-001-LOC-A12");
      setScanningMode(false);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Warehouse Operations</h1>
        <p className="text-sm text-gray-500 mt-1">Manage picking, packing, and shipping operations</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-yellow-50">
              <Clock className="size-6 text-yellow-600" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-gray-900">{activePickingTasks}</h3>
              <p className="text-sm text-gray-500">Active Picking</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-blue-50">
              <Package className="size-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-gray-900">{pendingPickingTasks}</h3>
              <p className="text-sm text-gray-500">Pending Tasks</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-orange-50">
              <Package className="size-6 text-orange-600" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-gray-900">{packingInProgress}</h3>
              <p className="text-sm text-gray-500">Packing Now</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-green-50">
              <CheckCircle className="size-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-gray-900">{completedPickingTasks}</h3>
              <p className="text-sm text-gray-500">Completed Today</p>
            </div>
          </div>
        </div>
      </div>

      {/* Barcode Scanner */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold mb-2">Quick Barcode Scanner</h2>
            <p className="text-blue-100 text-sm">Scan product barcodes for quick verification</p>
          </div>
          <button
            onClick={handleScan}
            disabled={scanningMode}
            className="flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors disabled:bg-gray-200 disabled:text-gray-500"
          >
            <Scan className="size-5" />
            {scanningMode ? "Scanning..." : "Start Scan"}
          </button>
        </div>
        {scanningMode && (
          <div className="mt-4 p-4 bg-blue-500/30 rounded-lg animate-pulse">
            <p className="text-sm">Scanning barcode...</p>
          </div>
        )}
        {scannedBarcode && !scanningMode && (
          <div className="mt-4 p-4 bg-green-500/30 rounded-lg flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Scanned Successfully</p>
              <p className="text-xs mt-1 text-blue-100">{scannedBarcode}</p>
            </div>
            <CheckCircle className="size-6" />
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="border-b border-gray-200">
          <div className="flex">
            <button
              onClick={() => setActiveTab("picking")}
              className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
                activeTab === "picking"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Picking Tasks ({pickingTasks.length})
            </button>
            <button
              onClick={() => setActiveTab("packing")}
              className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
                activeTab === "packing"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Packing Tasks ({packingTasks.length})
            </button>
          </div>
        </div>

        <div className="p-6">
          {activeTab === "picking" ? (
            <div className="space-y-4">
              {pickingTasks.map((task) => (
                <div
                  key={task.id}
                  className={`border rounded-lg p-4 ${
                    task.priority === "high" ? "border-red-300 bg-red-50" : "border-gray-200"
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900">{task.orderId}</h3>
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            task.priority === "high"
                              ? "bg-red-100 text-red-800"
                              : task.priority === "medium"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {task.priority.toUpperCase()}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            task.status === "completed"
                              ? "bg-green-100 text-green-800"
                              : task.status === "in-progress"
                              ? "bg-blue-100 text-blue-800"
                              : task.status === "paused"
                              ? "bg-orange-100 text-orange-800"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {task.status.replace("-", " ").toUpperCase()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{task.customer}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-sm text-gray-600 mb-1">
                        <User className="size-4" />
                        <span>{task.assignedTo}</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Clock className="size-3" />
                        <span>{task.deadline}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-medium text-gray-900">
                        {task.pickedItems} / {task.items} items
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          task.status === "completed" ? "bg-green-600" : "bg-blue-600"
                        }`}
                        style={{ width: `${(task.pickedItems / task.items) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {task.status === "pending" && (
                      <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                        Start Picking
                      </button>
                    )}
                    {task.status === "in-progress" && (
                      <>
                        <button className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                          Complete
                        </button>
                        <button className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                          Pause
                        </button>
                      </>
                    )}
                    {task.status === "completed" && (
                      <div className="flex items-center gap-2 text-sm text-green-600">
                        <CheckCircle className="size-4" />
                        <span>Task Completed</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {packingTasks.map((task) => (
                <div key={task.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900">{task.orderId}</h3>
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            task.status === "packed"
                              ? "bg-green-100 text-green-800"
                              : task.status === "packing"
                              ? "bg-blue-100 text-blue-800"
                              : task.status === "shipped"
                              ? "bg-purple-100 text-purple-800"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {task.status.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{task.customer}</p>
                    </div>
                    <div className="text-right text-sm">
                      <p className="text-gray-600">{task.packageType}</p>
                      <p className="text-gray-900 font-medium">{task.weight}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-3 text-sm">
                    <span className="text-gray-600">Items to pack:</span>
                    <span className="font-medium text-gray-900">{task.items} items</span>
                  </div>

                  <div className="flex gap-2">
                    {task.status === "ready" && (
                      <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                        Start Packing
                      </button>
                    )}
                    {task.status === "packing" && (
                      <button className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                        Mark as Packed
                      </button>
                    )}
                    {task.status === "packed" && (
                      <button className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm">
                        Generate Shipping Label
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
