import { useState } from "react";
import { Layout } from "./components/Layout";
import { Dashboard } from "./components/Dashboard";
import { UsersPage } from "./components/UsersPage";
import { InventoryPage } from "./components/InventoryPage";
import { OrdersPage } from "./components/OrdersPage";
import { ProductsPage } from "./components/ProductsPage";
import { ReportsPage } from "./components/ReportsPage";
import { WarehouseOpsPage } from "./components/WarehouseOpsPage";
import { VendorsPage } from "./components/VendorsPage";
import { CustomersPage } from "./components/CustomersPage";
import { WarehousesPage } from "./components/WarehousesPage";
import { PurchasePage } from "./components/PurchasePage";
import { QualityControlPage } from "./components/QualityControlPage";
import { LabelingPage } from "./components/LabelingPage";
import { ProformaPage } from "./components/ProformaPage";
import { BillingPage } from "./components/BillingPage";
import { DispatchPage } from "./components/DispatchPage";
import { ShipmentsPage } from "./components/ShipmentsPage";
import { FeedbackPage } from "./components/FeedbackPage";
import { SettingsPage } from "./components/SettingsPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard />;
      case "users":
        return <UsersPage />;
      case "products":
        return <ProductsPage />;
      case "vendors":
        return <VendorsPage />;
      case "customers":
        return <CustomersPage />;
      case "warehouses":
        return <WarehousesPage />;
      case "inventory":
        return <InventoryPage />;
      case "purchase":
        return <PurchasePage />;
      case "quality-control":
        return <QualityControlPage />;
      case "labeling":
        return <LabelingPage />;
      case "orders":
        return <OrdersPage />;
      case "proforma":
        return <ProformaPage />;
      case "billing":
        return <BillingPage />;
      case "warehouse-ops":
        return <WarehouseOpsPage />;
      case "dispatch":
        return <DispatchPage />;
      case "shipments":
        return <ShipmentsPage />;
      case "feedback":
        return <FeedbackPage />;
      case "reports":
        return <ReportsPage />;
      case "settings":
        return <SettingsPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
}
