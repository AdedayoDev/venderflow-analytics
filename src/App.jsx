/**
 * Main App Component
 * Entry point for the VendorFlow Analytics Dashboard
 */
import { useDashboardStore } from "./store/dashboard";
import { Dashboard } from "./pages/Dashboard";
import { AnalyticsPage } from "./pages/AnalyticsPage";
import { ReportsPage } from "./pages/ReportsPage";
import { UsersPage } from "./pages/UsersPage";
import { RevenuePage } from "./pages/RevenuePage";
import { SettingsPage } from "./pages/SettingsPage";
import { Layout } from "./components/layout/DashboardLayout";

export default function App() {
  const { activeMenuItem } = useDashboardStore();

  // Map menu items to page components
  const renderPage = () => {
    switch (activeMenuItem) {
      case "dashboard":
        return <Dashboard />;
      case "analytics":
        return <AnalyticsPage />;
      case "reports":
        return <ReportsPage />;
      case "users":
        return <UsersPage />;
      case "revenue":
        return <RevenuePage />;
      case "settings":
        return <SettingsPage />;
      default:
        return <Dashboard />;
    }
  };

  return <Layout>{renderPage()}</Layout>;
}
