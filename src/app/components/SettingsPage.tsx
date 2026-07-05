import { useState } from "react";
import { Settings, User, Bell, Shield, Palette, Database, Mail, Globe, Save, ChevronRight, Eye, EyeOff, Check, X, AlertCircle } from "lucide-react";

type SettingTab = "profile" | "notifications" | "security" | "appearance" | "integrations" | "company";

const tabs: { id: SettingTab; label: string; icon: React.ElementType }[] = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "integrations", label: "Integrations", icon: Globe },
  { id: "company", label: "Company", icon: Database },
];

function ToggleSwitch({ enabled, onChange }: { enabled: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${enabled ? "bg-blue-600" : "bg-gray-300"}`}
    >
      <span className={`inline-block size-4 transform rounded-full bg-white shadow transition-transform ${enabled ? "translate-x-6" : "translate-x-1"}`} />
    </button>
  );
}

function SaveBanner({ onSave, onCancel }: { onSave: () => void; onCancel: () => void }) {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-gray-900 text-white rounded-xl px-6 py-4 flex items-center gap-4 shadow-xl">
      <AlertCircle className="size-5 text-yellow-400" />
      <p className="text-sm">You have unsaved changes.</p>
      <button onClick={onCancel} className="px-3 py-1.5 border border-gray-600 text-gray-300 rounded-lg text-sm hover:bg-gray-800 transition-colors">Discard</button>
      <button onClick={onSave} className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 rounded-lg text-sm hover:bg-blue-700 transition-colors"><Save className="size-4" /> Save Changes</button>
    </div>
  );
}

function ProfileTab() {
  const [form, setForm] = useState({ name: "John Doe", email: "john.doe@company.com", phone: "+1 (555) 123-4567", role: "Super Admin", timezone: "America/New_York", language: "English" });
  const [dirty, setDirty] = useState(false);
  const update = (k: string, v: string) => { setForm(f => ({ ...f, [k]: v })); setDirty(true); };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Profile Settings</h2>
        <p className="text-sm text-gray-500">Update your personal information and preferences.</p>
      </div>
      <div className="flex items-center gap-6 p-6 bg-gray-50 rounded-xl">
        <div className="size-20 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">JD</div>
        <div>
          <h3 className="font-semibold text-gray-900">John Doe</h3>
          <p className="text-sm text-gray-500">Super Administrator</p>
          <button className="mt-2 text-sm text-blue-600 hover:text-blue-700 font-medium">Change Photo</button>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-6">
        {[
          { key: "name", label: "Full Name", type: "text" },
          { key: "email", label: "Email Address", type: "email" },
          { key: "phone", label: "Phone Number", type: "tel" },
          { key: "role", label: "Role", type: "text", disabled: true },
        ].map(f => (
          <div key={f.key}>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">{f.label}</label>
            <input
              type={f.type}
              value={form[f.key as keyof typeof form]}
              onChange={e => update(f.key, e.target.value)}
              disabled={f.disabled}
              className={`w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${f.disabled ? "bg-gray-50 text-gray-500 cursor-not-allowed" : ""}`}
            />
          </div>
        ))}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Timezone</label>
          <select value={form.timezone} onChange={e => update("timezone", e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            {["America/New_York", "America/Chicago", "America/Denver", "America/Los_Angeles", "Europe/London", "Asia/Kolkata"].map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Language</label>
          <select value={form.language} onChange={e => update("language", e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            {["English", "Spanish", "French", "German", "Hindi"].map(l => <option key={l}>{l}</option>)}
          </select>
        </div>
      </div>
      {dirty && <SaveBanner onSave={() => setDirty(false)} onCancel={() => setDirty(false)} />}
    </div>
  );
}

function NotificationsTab() {
  const [prefs, setPrefs] = useState({
    lowStock: true, newOrder: true, paymentReceived: true, qcFailed: true, shipmentDelay: true,
    emailSummary: true, browserPush: false, smsAlerts: false,
    orderUpdates: true, systemAlerts: true, weeklyReport: false, marketingUpdates: false,
  });
  const [dirty, setDirty] = useState(false);
  const update = (k: string, v: boolean) => { setPrefs(p => ({ ...p, [k]: v })); setDirty(true); };

  const groups = [
    {
      title: "Alert Types", desc: "Choose which events trigger notifications",
      items: [
        { key: "lowStock", label: "Low Stock Alerts", desc: "When product inventory falls below threshold" },
        { key: "newOrder", label: "New Order Received", desc: "When a new sales order is placed" },
        { key: "paymentReceived", label: "Payment Received", desc: "When an invoice is paid" },
        { key: "qcFailed", label: "QC Inspection Failed", desc: "When a quality inspection fails" },
        { key: "shipmentDelay", label: "Shipment Delays", desc: "When a shipment is delayed or has exception" },
      ],
    },
    {
      title: "Delivery Channels", desc: "How you receive notifications",
      items: [
        { key: "emailSummary", label: "Email Digest", desc: "Daily summary email of all activity" },
        { key: "browserPush", label: "Browser Notifications", desc: "Push notifications in browser" },
        { key: "smsAlerts", label: "SMS Alerts", desc: "Critical alerts via text message" },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Notification Preferences</h2>
        <p className="text-sm text-gray-500">Control how and when you receive notifications.</p>
      </div>
      {groups.map(group => (
        <div key={group.title} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="p-5 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">{group.title}</h3>
            <p className="text-sm text-gray-500 mt-0.5">{group.desc}</p>
          </div>
          <div className="divide-y divide-gray-100">
            {group.items.map(item => (
              <div key={item.key} className="flex items-center justify-between p-5">
                <div>
                  <p className="text-sm font-medium text-gray-900">{item.label}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                </div>
                <ToggleSwitch enabled={prefs[item.key as keyof typeof prefs] as boolean} onChange={v => update(item.key, v)} />
              </div>
            ))}
          </div>
        </div>
      ))}
      {dirty && <SaveBanner onSave={() => setDirty(false)} onCancel={() => setDirty(false)} />}
    </div>
  );
}

function SecurityTab() {
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [currentPwd, setCurrentPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [twoFA, setTwoFA] = useState(false);
  const [sessionTimeout, setSessionTimeout] = useState("60");

  const passwordStrength = newPwd.length === 0 ? 0 : newPwd.length < 6 ? 1 : newPwd.length < 10 ? 2 : /[A-Z]/.test(newPwd) && /[0-9]/.test(newPwd) ? 4 : 3;
  const strengthLabels = ["", "Weak", "Fair", "Good", "Strong"];
  const strengthColors = ["", "bg-red-500", "bg-yellow-500", "bg-blue-500", "bg-green-500"];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Security Settings</h2>
        <p className="text-sm text-gray-500">Keep your account safe and secure.</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">Change Password</h3>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Current Password</label>
            <div className="relative">
              <input type={showCurrent ? "text" : "password"} value={currentPwd} onChange={e => setCurrentPwd(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <button onClick={() => setShowCurrent(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                {showCurrent ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">New Password</label>
            <div className="relative">
              <input type={showNew ? "text" : "password"} value={newPwd} onChange={e => setNewPwd(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <button onClick={() => setShowNew(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                {showNew ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            {newPwd.length > 0 && (
              <div className="mt-2">
                <div className="flex gap-1 mb-1">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className={`h-1.5 flex-1 rounded-full ${i <= passwordStrength ? strengthColors[passwordStrength] : "bg-gray-200"}`} />
                  ))}
                </div>
                <p className={`text-xs ${passwordStrength >= 3 ? "text-green-600" : passwordStrength === 2 ? "text-yellow-600" : "text-red-600"}`}>{strengthLabels[passwordStrength]}</p>
              </div>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Confirm New Password</label>
            <div className="relative">
              <input type="password" value={confirmPwd} onChange={e => setConfirmPwd(e.target.value)} className={`w-full border rounded-lg px-3 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${confirmPwd && confirmPwd !== newPwd ? "border-red-400 focus:ring-red-500" : "border-gray-300"}`} />
              {confirmPwd && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  {confirmPwd === newPwd ? <Check className="size-4 text-green-500" /> : <X className="size-4 text-red-400" />}
                </div>
              )}
            </div>
            {confirmPwd && confirmPwd !== newPwd && <p className="text-xs text-red-500 mt-1">Passwords do not match</p>}
          </div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm transition-colors">Update Password</button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">Two-Factor Authentication</h3>
        </div>
        <div className="p-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-900">Enable 2FA</p>
            <p className="text-xs text-gray-500 mt-0.5">Add an extra layer of security with authenticator app or SMS</p>
          </div>
          <ToggleSwitch enabled={twoFA} onChange={setTwoFA} />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">Session Settings</h3>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Auto-logout after (minutes)</label>
            <select value={sessionTimeout} onChange={e => setSessionTimeout(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              {["15", "30", "60", "120", "240"].map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
            <p className="text-sm text-yellow-800">Active sessions: <strong>2 devices</strong>. <button className="underline hover:no-underline">Sign out all other sessions</button></p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AppearanceTab() {
  const [theme, setTheme] = useState("light");
  const [density, setDensity] = useState("comfortable");
  const [accentColor, setAccentColor] = useState("#2563eb");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Appearance</h2>
        <p className="text-sm text-gray-500">Customize the look and feel of the dashboard.</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Theme</label>
          <div className="flex gap-4">
            {[
              { id: "light", label: "Light", preview: "bg-white border-2 border-gray-200" },
              { id: "dark", label: "Dark", preview: "bg-gray-900 border-2 border-gray-600" },
              { id: "system", label: "System", preview: "bg-gradient-to-r from-white to-gray-900 border-2 border-gray-300" },
            ].map(t => (
              <button key={t.id} onClick={() => setTheme(t.id)} className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${theme === t.id ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300"}`}>
                <div className={`size-16 rounded-lg ${t.preview}`} />
                <span className="text-sm text-gray-700">{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Table Density</label>
          <div className="flex gap-3">
            {["compact", "comfortable", "spacious"].map(d => (
              <button key={d} onClick={() => setDensity(d)} className={`px-4 py-2 rounded-lg text-sm capitalize transition-colors border ${density === d ? "border-blue-500 bg-blue-50 text-blue-700" : "border-gray-300 text-gray-700 hover:bg-gray-50"}`}>{d}</button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Accent Color</label>
          <div className="flex items-center gap-4">
            <input type="color" value={accentColor} onChange={e => setAccentColor(e.target.value)} className="size-10 rounded-lg border border-gray-300 cursor-pointer" />
            <div className="flex gap-2">
              {["#2563eb", "#7c3aed", "#059669", "#dc2626", "#d97706"].map(c => (
                <button key={c} onClick={() => setAccentColor(c)} className={`size-8 rounded-full border-2 transition-all ${accentColor === c ? "border-gray-900 scale-110" : "border-transparent"}`} style={{ backgroundColor: c }} />
              ))}
            </div>
          </div>
        </div>

        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm transition-colors"><Save className="size-4" /> Save Appearance</button>
      </div>
    </div>
  );
}

function IntegrationsTab() {
  const integrations = [
    { name: "Tally ERP", desc: "Sync accounting data and invoices", status: "Connected", color: "bg-blue-100 text-blue-700", logo: "T" },
    { name: "Shiprocket", desc: "Courier and logistics integration", status: "Connected", color: "bg-orange-100 text-orange-700", logo: "SR" },
    { name: "SendGrid", desc: "Email notifications and alerts", status: "Disconnected", color: "bg-gray-100 text-gray-600", logo: "SG" },
    { name: "Twilio SMS", desc: "SMS alerts for critical events", status: "Disconnected", color: "bg-gray-100 text-gray-600", logo: "TW" },
    { name: "Razorpay", desc: "Online payment gateway", status: "Connected", color: "bg-teal-100 text-teal-700", logo: "RP" },
    { name: "Slack", desc: "Team notifications and alerts", status: "Disconnected", color: "bg-gray-100 text-gray-600", logo: "SL" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Integrations</h2>
        <p className="text-sm text-gray-500">Connect third-party tools and services.</p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {integrations.map(int => (
          <div key={int.name} className="bg-white rounded-xl border border-gray-200 p-5 flex items-start gap-4">
            <div className="size-10 bg-gray-100 rounded-lg flex items-center justify-center font-bold text-gray-600 text-sm">{int.logo}</div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <p className="font-medium text-gray-900">{int.name}</p>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${int.color}`}>{int.status}</span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">{int.desc}</p>
              <button className={`mt-3 text-xs font-medium ${int.status === "Connected" ? "text-red-600 hover:text-red-700" : "text-blue-600 hover:text-blue-700"}`}>
                {int.status === "Connected" ? "Disconnect" : "Connect"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CompanyTab() {
  const [form, setForm] = useState({
    name: "InventoryPro Corp", gst: "27AAPFV1234A1Z5", pan: "AAPFV1234A", address: "100 Business Park, Suite 400", city: "New York", country: "United States", currency: "USD", fiscalYear: "April–March", taxRate: "18",
  });
  const [dirty, setDirty] = useState(false);
  const update = (k: string, v: string) => { setForm(f => ({ ...f, [k]: v })); setDirty(true); };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Company Settings</h2>
        <p className="text-sm text-gray-500">Configure your organization's information and defaults.</p>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
        <div className="grid grid-cols-2 gap-5">
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Company Name <span className="text-red-500">*</span></label>
            <input value={form.name} onChange={e => update("name", e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">GST Number</label>
            <input value={form.gst} onChange={e => update("gst", e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">PAN Number</label>
            <input value={form.pan} onChange={e => update("pan", e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono" />
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Address</label>
            <input value={form.address} onChange={e => update("address", e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Default Currency</label>
            <select value={form.currency} onChange={e => update("currency", e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              {["USD", "INR", "EUR", "GBP", "AED"].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Default Tax Rate (%)</label>
            <input type="number" value={form.taxRate} onChange={e => update("taxRate", e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Fiscal Year</label>
            <select value={form.fiscalYear} onChange={e => update("fiscalYear", e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>April–March</option>
              <option>January–December</option>
              <option>October–September</option>
            </select>
          </div>
        </div>
      </div>
      {dirty && <SaveBanner onSave={() => setDirty(false)} onCancel={() => setDirty(false)} />}
    </div>
  );
}

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingTab>("profile");

  const renderContent = () => {
    switch (activeTab) {
      case "profile": return <ProfileTab />;
      case "notifications": return <NotificationsTab />;
      case "security": return <SecurityTab />;
      case "appearance": return <AppearanceTab />;
      case "integrations": return <IntegrationsTab />;
      case "company": return <CompanyTab />;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-500 mt-1">Manage your account, preferences, and system configuration.</p>
      </div>

      <div className="flex gap-6">
        {/* Sidebar */}
        <div className="w-56 flex-shrink-0">
          <nav className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center justify-between px-4 py-3.5 text-sm transition-colors border-b border-gray-100 last:border-0 ${activeTab === tab.id ? "bg-blue-50 text-blue-700 font-medium" : "text-gray-700 hover:bg-gray-50"}`}
              >
                <div className="flex items-center gap-3">
                  <tab.icon className="size-4" />
                  {tab.label}
                </div>
                {activeTab === tab.id && <ChevronRight className="size-4" />}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}
