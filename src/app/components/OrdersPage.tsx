import { useState } from "react";
import { Plus, Search, ShoppingBag, Phone, Globe, MessageCircle, Package, CheckCircle, AlertCircle } from "lucide-react";

interface Product {
  id: string;
  sku: string;
  name: string;
  price: number;
  stock: number;
  image: string;
}

interface OrderItem {
  product: Product;
  quantity: number;
}

interface Substitute {
  product: Product;
  reason: string;
}

const mockProducts: Product[] = [
  { id: "1", sku: "SKU-001", name: "Premium Widget A", price: 299.99, stock: 450, image: "PW" },
  { id: "2", sku: "SKU-002", name: "Standard Component B", price: 149.99, stock: 28, image: "SC" },
  { id: "3", sku: "SKU-003", name: "Basic Tool C", price: 89.99, stock: 0, image: "BT" },
  { id: "4", sku: "SKU-004", name: "Advanced Kit D", price: 499.99, stock: 15, image: "AK" },
  { id: "5", sku: "SKU-005", name: "Starter Pack E", price: 199.99, stock: 189, image: "SP" },
];

const mockSubstitutes: Record<string, Substitute[]> = {
  "3": [
    { product: { id: "6", sku: "SKU-006", name: "Alternative Tool C+", price: 99.99, stock: 120, image: "AT" }, reason: "Similar features, better availability" },
    { product: { id: "7", sku: "SKU-007", name: "Budget Tool C-Lite", price: 69.99, stock: 85, image: "BL" }, reason: "Lower cost alternative" },
  ],
};

type OrderChannel = "web" | "phone" | "whatsapp";

export function OrdersPage() {
  const [orderChannel, setOrderChannel] = useState<OrderChannel>("web");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [showProductSearch, setShowProductSearch] = useState(false);
  const [showSubstitutes, setShowSubstitutes] = useState<string | null>(null);

  const filteredProducts = mockProducts.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) || product.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToOrder = (product: Product) => {
    const existing = orderItems.find((item) => item.product.id === product.id);
    if (existing) {
      setOrderItems(orderItems.map((item) => (item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)));
    } else {
      setOrderItems([...orderItems, { product, quantity: 1 }]);
    }
    setShowProductSearch(false);
    setSearchTerm("");
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setOrderItems(orderItems.filter((item) => item.product.id !== productId));
    } else {
      setOrderItems(orderItems.map((item) => (item.product.id === productId ? { ...item, quantity } : item)));
    }
  };

  const replaceProduct = (oldProductId: string, newProduct: Product) => {
    setOrderItems(orderItems.map((item) => (item.product.id === oldProductId ? { product: newProduct, quantity: item.quantity } : item)));
    setShowSubstitutes(null);
  };

  const calculateTotal = () => {
    return orderItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Order Capture</h1>
          <p className="text-sm text-gray-500 mt-1">Create and manage customer orders</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order Form - Left Side */}
        <div className="lg:col-span-2 space-y-6">
          {/* Order Channel Selection */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Channel</h2>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => setOrderChannel("web")}
                className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-colors ${
                  orderChannel === "web" ? "border-blue-600 bg-blue-50" : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <Globe className={`size-6 ${orderChannel === "web" ? "text-blue-600" : "text-gray-600"}`} />
                <span className={`text-sm font-medium ${orderChannel === "web" ? "text-blue-600" : "text-gray-900"}`}>Web</span>
              </button>
              <button
                onClick={() => setOrderChannel("phone")}
                className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-colors ${
                  orderChannel === "phone" ? "border-blue-600 bg-blue-50" : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <Phone className={`size-6 ${orderChannel === "phone" ? "text-blue-600" : "text-gray-600"}`} />
                <span className={`text-sm font-medium ${orderChannel === "phone" ? "text-blue-600" : "text-gray-900"}`}>Phone</span>
              </button>
              <button
                onClick={() => setOrderChannel("whatsapp")}
                className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-colors ${
                  orderChannel === "whatsapp" ? "border-blue-600 bg-blue-50" : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <MessageCircle className={`size-6 ${orderChannel === "whatsapp" ? "text-blue-600" : "text-gray-600"}`} />
                <span className={`text-sm font-medium ${orderChannel === "whatsapp" ? "text-blue-600" : "text-gray-900"}`}>WhatsApp</span>
              </button>
            </div>
          </div>

          {/* Customer Selection */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Customer Details</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Select Customer</label>
                <select
                  value={selectedCustomer}
                  onChange={(e) => setSelectedCustomer(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Choose a customer...</option>
                  <option value="1">Acme Corp - John Smith</option>
                  <option value="2">TechStart Inc - Sarah Johnson</option>
                  <option value="3">Global Traders - Mike Brown</option>
                  <option value="4">Metro Supplies - Emily Davis</option>
                </select>
              </div>
            </div>
          </div>

          {/* Product Search */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Add Products</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products by name or SKU..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setShowProductSearch(e.target.value.length > 0);
                }}
                onFocus={() => searchTerm && setShowProductSearch(true)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {showProductSearch && (
                <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-96 overflow-y-auto">
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                      <button
                        key={product.id}
                        onClick={() => addToOrder(product)}
                        className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 border-b border-gray-100 last:border-b-0 text-left"
                      >
                        <div className="size-12 bg-blue-100 rounded-lg flex items-center justify-center font-semibold text-blue-600">
                          {product.image}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{product.name}</p>
                          <p className="text-xs text-gray-500">{product.sku}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold text-gray-900">${product.price}</p>
                          <span
                            className={`text-xs ${
                              product.stock > 50 ? "text-green-600" : product.stock > 0 ? "text-yellow-600" : "text-red-600"
                            }`}
                          >
                            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                          </span>
                        </div>
                      </button>
                    ))
                  ) : (
                    <div className="p-8 text-center">
                      <Package className="size-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">No products found</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Order Items */}
          {orderItems.length > 0 && (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Items</h2>
              <div className="space-y-4">
                {orderItems.map((item) => (
                  <div key={item.product.id}>
                    <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
                      <div className="size-16 bg-blue-100 rounded-lg flex items-center justify-center font-semibold text-blue-600">
                        {item.product.image}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{item.product.name}</p>
                        <p className="text-xs text-gray-500">{item.product.sku}</p>
                        <div className="flex items-center gap-2 mt-2">
                          {item.product.stock === 0 && (
                            <>
                              <span className="inline-flex items-center gap-1 text-xs text-red-600">
                                <AlertCircle className="size-3" />
                                Out of stock
                              </span>
                              <button
                                onClick={() => setShowSubstitutes(item.product.id)}
                                className="text-xs text-blue-600 hover:text-blue-700 font-medium"
                              >
                                View substitutes
                              </button>
                            </>
                          )}
                          {item.product.stock > 0 && item.product.stock < 30 && (
                            <span className="inline-flex items-center gap-1 text-xs text-yellow-600">
                              <AlertCircle className="size-3" />
                              Low stock: {item.product.stock} available
                            </span>
                          )}
                          {item.product.stock >= 30 && (
                            <span className="inline-flex items-center gap-1 text-xs text-green-600">
                              <CheckCircle className="size-3" />
                              In stock
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="size-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50"
                          >
                            -
                          </button>
                          <input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value) || 0)}
                            className="w-16 text-center px-2 py-1 border border-gray-300 rounded-lg"
                          />
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="size-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50"
                          >
                            +
                          </button>
                        </div>
                        <div className="text-right w-24">
                          <p className="text-sm font-semibold text-gray-900">${(item.product.price * item.quantity).toFixed(2)}</p>
                        </div>
                      </div>
                    </div>

                    {/* Substitute Products */}
                    {showSubstitutes === item.product.id && mockSubstitutes[item.product.id] && (
                      <div className="mt-2 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <p className="text-sm font-medium text-gray-900 mb-3">Suggested Substitutes</p>
                        <div className="space-y-2">
                          {mockSubstitutes[item.product.id].map((sub) => (
                            <div key={sub.product.id} className="flex items-center gap-3 p-3 bg-white rounded-lg">
                              <div className="size-12 bg-green-100 rounded-lg flex items-center justify-center font-semibold text-green-600">
                                {sub.product.image}
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-900">{sub.product.name}</p>
                                <p className="text-xs text-gray-500">{sub.reason}</p>
                                <p className="text-xs text-green-600 mt-1">{sub.product.stock} in stock</p>
                              </div>
                              <div className="text-right">
                                <p className="text-sm font-semibold text-gray-900">${sub.product.price}</p>
                                <button
                                  onClick={() => replaceProduct(item.product.id, sub.product)}
                                  className="mt-1 px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700"
                                >
                                  Replace
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Order Summary - Right Side */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Items</span>
                <span className="text-gray-900">{orderItems.reduce((sum, item) => sum + item.quantity, 0)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="text-gray-900">${calculateTotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Tax (10%)</span>
                <span className="text-gray-900">${(calculateTotal() * 0.1).toFixed(2)}</span>
              </div>
              <div className="pt-3 border-t border-gray-200">
                <div className="flex justify-between">
                  <span className="font-semibold text-gray-900">Total</span>
                  <span className="font-semibold text-gray-900 text-xl">${(calculateTotal() * 1.1).toFixed(2)}</span>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <button
                disabled={orderItems.length === 0 || !selectedCustomer}
                className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed font-medium"
              >
                Create Order
              </button>
              <button className="w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                Save as Draft
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
