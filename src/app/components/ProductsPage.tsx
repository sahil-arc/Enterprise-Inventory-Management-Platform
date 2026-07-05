import { useState } from "react";
import { Plus, Search, Filter, Edit2, Trash2, Eye, Upload, Download, Package } from "lucide-react";

interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  description: string;
  price: number;
  costPrice: number;
  stock: number;
  minStock: number;
  status: "Active" | "Inactive";
  image: string;
}

const mockProducts: Product[] = [
  {
    id: "1",
    sku: "SKU-001",
    name: "Premium Widget A",
    category: "Electronics",
    description: "High-quality premium widget with advanced features",
    price: 299.99,
    costPrice: 180.00,
    stock: 450,
    minStock: 100,
    status: "Active",
    image: "PW",
  },
  {
    id: "2",
    sku: "SKU-002",
    name: "Standard Component B",
    category: "Components",
    description: "Standard component for general use",
    price: 149.99,
    costPrice: 85.00,
    stock: 28,
    minStock: 50,
    status: "Active",
    image: "SC",
  },
  {
    id: "3",
    sku: "SKU-003",
    name: "Basic Tool C",
    category: "Tools",
    description: "Essential tool for everyday tasks",
    price: 89.99,
    costPrice: 45.00,
    stock: 0,
    minStock: 25,
    status: "Active",
    image: "BT",
  },
  {
    id: "4",
    sku: "SKU-004",
    name: "Advanced Kit D",
    category: "Kits",
    description: "Complete kit with all necessary components",
    price: 499.99,
    costPrice: 320.00,
    stock: 15,
    minStock: 30,
    status: "Active",
    image: "AK",
  },
  {
    id: "5",
    sku: "SKU-005",
    name: "Starter Pack E",
    category: "Packages",
    description: "Perfect starter package for beginners",
    price: 199.99,
    costPrice: 125.00,
    stock: 189,
    minStock: 50,
    status: "Active",
    image: "SP",
  },
];

const categories = ["All Categories", "Electronics", "Components", "Tools", "Kits", "Packages"];

export function ProductsPage() {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All Categories");
  const [filterStatus, setFilterStatus] = useState("All");
  const [showDrawer, setShowDrawer] = useState(false);
  const [drawerMode, setDrawerMode] = useState<"view" | "edit" | "create">("view");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === "All Categories" || product.category === filterCategory;
    const matchesStatus = filterStatus === "All" || product.status === filterStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const openDrawer = (mode: "view" | "edit" | "create", product?: Product) => {
    setDrawerMode(mode);
    setSelectedProduct(product || null);
    setShowDrawer(true);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Product Management</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your product catalog</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            <Upload className="size-4" />
            Bulk Upload
          </button>
          <button
            onClick={() => openDrawer("create")}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="size-4" />
            Add Product
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-[300px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="size-5 text-gray-400" />
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="size-4" />
            Export
          </button>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <div key={product.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
            <div className="h-48 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
              <div className="text-4xl font-bold text-blue-600">{product.image}</div>
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
                  <p className="text-xs text-gray-500">{product.sku}</p>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    product.status === "Active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {product.status}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-xs text-gray-500">Price</p>
                  <p className="text-lg font-semibold text-gray-900">${product.price}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">Stock</p>
                  <p
                    className={`text-lg font-semibold ${
                      product.stock === 0 ? "text-red-600" : product.stock < product.minStock ? "text-yellow-600" : "text-green-600"
                    }`}
                  >
                    {product.stock}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => openDrawer("view", product)}
                  className="flex-1 flex items-center justify-center gap-1 px-3 py-2 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Eye className="size-3" />
                  View
                </button>
                <button
                  onClick={() => openDrawer("edit", product)}
                  className="flex-1 flex items-center justify-center gap-1 px-3 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Edit2 className="size-3" />
                  Edit
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <Package className="size-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No products found</h3>
          <p className="text-sm text-gray-500">Try adjusting your filters or search terms</p>
        </div>
      )}

      {/* Right Drawer */}
      {showDrawer && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div onClick={() => setShowDrawer(false)} className="absolute inset-0 bg-black/30" />
          <div className="relative w-full max-w-2xl bg-white shadow-xl overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                {drawerMode === "create" ? "Add New Product" : drawerMode === "edit" ? "Edit Product" : "Product Details"}
              </h2>
              <button onClick={() => setShowDrawer(false)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Plus className="size-5 text-gray-600 rotate-45" />
              </button>
            </div>

            <div className="p-6">
              {drawerMode === "view" && selectedProduct ? (
                <div className="space-y-6">
                  <div className="h-64 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
                    <div className="text-6xl font-bold text-blue-600">{selectedProduct.image}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-medium text-gray-700">Product Name</label>
                      <p className="mt-1 text-gray-900">{selectedProduct.name}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">SKU</label>
                      <p className="mt-1 text-gray-900">{selectedProduct.sku}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Category</label>
                      <p className="mt-1 text-gray-900">{selectedProduct.category}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Status</label>
                      <p className="mt-1">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            selectedProduct.status === "Active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {selectedProduct.status}
                        </span>
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Price</label>
                      <p className="mt-1 text-gray-900">${selectedProduct.price}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Cost Price</label>
                      <p className="mt-1 text-gray-900">${selectedProduct.costPrice}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Current Stock</label>
                      <p className="mt-1 text-gray-900">{selectedProduct.stock}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Minimum Stock</label>
                      <p className="mt-1 text-gray-900">{selectedProduct.minStock}</p>
                    </div>
                    <div className="col-span-2">
                      <label className="text-sm font-medium text-gray-700">Description</label>
                      <p className="mt-1 text-gray-900">{selectedProduct.description}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <form className="space-y-6">
                  <div className="h-64 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center cursor-pointer hover:from-blue-200 hover:to-blue-300 transition-colors">
                    <div className="text-center">
                      <Upload className="size-12 text-blue-600 mx-auto mb-2" />
                      <p className="text-sm text-blue-600 font-medium">Click to upload product image</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                      <input
                        type="text"
                        defaultValue={selectedProduct?.name}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter product name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">SKU</label>
                      <input
                        type="text"
                        defaultValue={selectedProduct?.sku}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter SKU"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                      <select
                        defaultValue={selectedProduct?.category}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        {categories.filter((c) => c !== "All Categories").map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                      <input
                        type="number"
                        step="0.01"
                        defaultValue={selectedProduct?.price}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="0.00"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Cost Price</label>
                      <input
                        type="number"
                        step="0.01"
                        defaultValue={selectedProduct?.costPrice}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="0.00"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Current Stock</label>
                      <input
                        type="number"
                        defaultValue={selectedProduct?.stock}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="0"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Minimum Stock</label>
                      <input
                        type="number"
                        defaultValue={selectedProduct?.minStock}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="0"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                      <select
                        defaultValue={selectedProduct?.status}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                      </select>
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                      <textarea
                        defaultValue={selectedProduct?.description}
                        rows={4}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter product description"
                      />
                    </div>
                  </div>
                  <div className="flex gap-3 pt-4">
                    <button
                      type="submit"
                      className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      {drawerMode === "create" ? "Create Product" : "Save Changes"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowDrawer(false)}
                      className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
