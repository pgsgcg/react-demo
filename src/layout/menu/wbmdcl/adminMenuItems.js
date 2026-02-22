// ------------------------ menuItems.js ------------------------
import DashboardIcon from "@mui/icons-material/Dashboard";
import AssessmentIcon from "@mui/icons-material/Assessment";
import SettingsIcon from "@mui/icons-material/Settings";
import BarChartIcon from "@mui/icons-material/BarChart";
import InventoryIcon from "@mui/icons-material/Inventory";
import PublicIcon from "@mui/icons-material/Public";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import PersonIcon from "@mui/icons-material/Person";
import BuildIcon from "@mui/icons-material/Build";

const menuItems = [
  {
    label: "Dashboard",
    icon: DashboardIcon,
    path: "/",
  },
  {
    label: "Reports",
    icon: AssessmentIcon,
    children: [
      {
        label: "Sales Report",
        icon: BarChartIcon,
        path: "/reports/sales",
      },
      {
        label: "Inventory Report",
        icon: InventoryIcon,
        path: "/reports/inventory",
      },
      {
        label: "Advanced",
        icon: AssessmentIcon,
        children: [
          {
            label: "Region Wise",
            icon: PublicIcon,
            path: "/reports/region",
          },
          {
            label: "Date Wise",
            icon: CalendarTodayIcon,
            path: "/reports/date",
          },
        ],
      },
    ],
  },
  {
    label: "Settings",
    icon: SettingsIcon,
    children: [
      {
        label: "Profile",
        icon: PersonIcon,
        path: "/settings/profile",
      },
      {
        label: "System",
        icon: BuildIcon,
        path: "/settings/system",
      },
    ],
  },
];

export default menuItems;