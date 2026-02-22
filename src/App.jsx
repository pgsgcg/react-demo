import { Routes, Route } from "react-router-dom";
//import Layout from "./layout/Layout";
//import Layout from "./layout/primary/PrimaryLayout";
import Layout from "./layout/secondary/SecondaryLayout";
import Dashboard from "./pages/Dashboard";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />

        <Route path="reports" element={<Reports />}>
          <Route path="sales" element={<div>Sales Report Page</div>} />
          <Route path="inventory" element={<div>Inventory Report Page</div>} />
        </Route>

        <Route path="settings" element={<Settings />}>
          <Route path="profile" element={<div>Profile Settings Page</div>} />
          <Route path="system" element={<div>System Settings Page</div>} />
        </Route>
      </Route>
    </Routes>
  );
}