// ------------------------ adminMenuItems.js ------------------------
import { Dashboard, Assessment, Settings, Folder } from "@mui/icons-material";

const adminMenuItems = [
  { text: "Dashboard", icon: Dashboard, path: "/" },
  {
    text: "Reports",
    icon: Assessment,
    children: [
      { text: "Sales Report", path: "/reports/sales", icon: Folder },
      { text: "Inventory Report", path: "/reports/inventory", icon: Folder },
    ],
  },
  {
    text: "Settings",
    icon: Settings,
    children: [
      { text: "Profile Settings", path: "/settings/profile", icon: Folder },
      { text: "System Settings", path: "/settings/system", icon: Folder },
    ],
  },
];

export default adminMenuItems;