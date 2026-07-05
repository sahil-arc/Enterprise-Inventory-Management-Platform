import { useState } from "react";
import { Plus, Search, Filter, Edit2, Trash2, Eye, CheckCircle, XCircle } from "lucide-react";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: "Active" | "Inactive";
  lastLogin: string;
  avatar: string;
}

const mockUsers: User[] = [
  { id: "1", name: "John Doe", email: "john@company.com", role: "Super Admin", status: "Active", lastLogin: "2024-02-06 09:30", avatar: "JD" },
  { id: "2", name: "Sarah Smith", email: "sarah@company.com", role: "Inventory Manager", status: "Active", lastLogin: "2024-02-06 08:15", avatar: "SS" },
  { id: "3", name: "Mike Johnson", email: "mike@company.com", role: "Purchase Manager", status: "Active", lastLogin: "2024-02-05 16:45", avatar: "MJ" },
  { id: "4", name: "Emily Davis", email: "emily@company.com", role: "Warehouse Staff", status: "Active", lastLogin: "2024-02-06 07:00", avatar: "ED" },
  { id: "5", name: "Robert Brown", email: "robert@company.com", role: "Sales Executive", status: "Active", lastLogin: "2024-02-06 10:20", avatar: "RB" },
  { id: "6", name: "Lisa Wilson", email: "lisa@company.com", role: "Accounts Team", status: "Inactive", lastLogin: "2024-01-28 14:30", avatar: "LW" },
  { id: "7", name: "David Lee", email: "david@company.com", role: "QA / Auditor", status: "Active", lastLogin: "2024-02-05 11:50", avatar: "DL" },
];

const roles = [
  "Super Admin",
  "Inventory Manager",
  "Purchase Manager",
  "Warehouse Staff",
  "Sales Executive",
  "Accounts Team",
  "QA / Auditor",
];

const permissions = [
  { module: "Dashboard", view: true, create: false, edit: false, delete: false },
  { module: "Masters", view: true, create: true, edit: true, delete: true },
  { module: "Inventory", view: true, create: true, edit: true, delete: false },
  { module: "Purchase", view: true, create: true, edit: true, delete: false },
  { module: "Orders", view: true, create: true, edit: true, delete: false },
  { module: "Reports", view: true, create: false, edit: false, delete: false },
];

export function UsersPage() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("All");
  const [showDrawer, setShowDrawer] = useState(false);
  const [drawerMode, setDrawerMode] = useState<"view" | "edit" | "create">("view");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showPermissions, setShowPermissions] = useState(false);

  const filteredUsers = users.filter((user) => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === "All" || user.role === filterRole;
    return matchesSearch && matchesRole;
  });

  const openDrawer = (mode: "view" | "edit" | "create", user?: User) => {
    setDrawerMode(mode);
    setSelectedUser(user || null);
    setShowDrawer(true);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Users & Role Management</h1>
          <p className="text-sm text-gray-500 mt-1">Manage user accounts and permissions</p>
        </div>
        <button
          onClick={() => openDrawer("create")}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="size-4" />
          Add User
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-[300px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="size-5 text-gray-400" />
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="All">All Roles</option>
              {roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </div>
          <button
            onClick={() => setShowPermissions(!showPermissions)}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            {showPermissions ? "Hide" : "Show"} Permissions Matrix
          </button>
        </div>
      </div>

      {/* Permissions Matrix */}
      {showPermissions && (
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Role Permission Matrix</h2>
            <p className="text-sm text-gray-500 mt-1">Configure permissions for each module</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Module</th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase">View</th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Create</th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Edit</th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Delete</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {permissions.map((perm) => (
                  <tr key={perm.module} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{perm.module}</td>
                    <td className="px-6 py-4 text-center">
                      <input type="checkbox" checked={perm.view} readOnly className="size-4 rounded border-gray-300 text-blue-600" />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <input type="checkbox" checked={perm.create} readOnly className="size-4 rounded border-gray-300 text-blue-600" />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <input type="checkbox" checked={perm.edit} readOnly className="size-4 rounded border-gray-300 text-blue-600" />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <input type="checkbox" checked={perm.delete} readOnly className="size-4 rounded border-gray-300 text-blue-600" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Users Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">User</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Role</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Last Login</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="size-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {user.avatar}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{user.role}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        user.status === "Active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {user.status === "Active" ? <CheckCircle className="size-3" /> : <XCircle className="size-3" />}
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{user.lastLogin}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openDrawer("view", user)}
                        className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                        title="View"
                      >
                        <Eye className="size-4" />
                      </button>
                      <button
                        onClick={() => openDrawer("edit", user)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit2 className="size-4" />
                      </button>
                      <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right Drawer */}
      {showDrawer && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div onClick={() => setShowDrawer(false)} className="absolute inset-0 bg-black/30" />
          <div className="relative w-full max-w-md bg-white shadow-xl overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                {drawerMode === "create" ? "Add New User" : drawerMode === "edit" ? "Edit User" : "User Details"}
              </h2>
              <button onClick={() => setShowDrawer(false)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Plus className="size-5 text-gray-600 rotate-45" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {drawerMode === "view" && selectedUser ? (
                <>
                  <div className="flex items-center gap-4">
                    <div className="size-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-xl font-semibold">
                      {selectedUser.avatar}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{selectedUser.name}</h3>
                      <p className="text-sm text-gray-500">{selectedUser.email}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700">Role</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedUser.role}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Status</label>
                      <p className="mt-1">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            selectedUser.status === "Active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {selectedUser.status}
                        </span>
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Last Login</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedUser.lastLogin}</p>
                    </div>
                  </div>
                </>
              ) : (
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      defaultValue={selectedUser?.name}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      defaultValue={selectedUser?.email}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter email"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                    <select
                      defaultValue={selectedUser?.role}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {roles.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select
                      defaultValue={selectedUser?.status}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                  {drawerMode === "create" && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                      <input
                        type="password"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter password"
                      />
                    </div>
                  )}
                  <div className="flex gap-3 pt-4">
                    <button
                      type="submit"
                      className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      {drawerMode === "create" ? "Create User" : "Save Changes"}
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