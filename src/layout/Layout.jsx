import React, { useState, useEffect } from "react";
import {
  Box,
  CssBaseline,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  Divider,
  Select,
  MenuItem as MuiMenuItem,
  Tooltip,
  Breadcrumbs,
  Link as MuiLink,
  Avatar,
  Menu,
  MenuItem,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import {
  Menu as MenuIcon,
  ChevronLeft,
  Dashboard,
  Assessment,
  Settings,
  ExpandLess,
  ExpandMore,
  Folder,
} from "@mui/icons-material";
import { NavLink, Outlet, useLocation } from "react-router-dom";

import emblem from "../assets/mj-logo.png";
import clientlogo from "../assets/bsmc-logo-final.png";

const drawerWidth = 240;
const miniWidth = 72;
const headerHeight = 80;

export default function Layout() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const location = useLocation();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [language, setLanguage] = useState("English");
  const [currentTime, setCurrentTime] = useState(new Date());
  const [anchorEl, setAnchorEl] = useState(null);

  // Multi-level state
  const [openReports, setOpenReports] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDateTime = currentTime.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  // Multi-level menu
  const menuItems = [
    { text: "Dashboard", icon: <Dashboard />, path: "/" },
    {
      text: "Reports",
      icon: <Assessment />,
      children: [
        { text: "Sales Report", path: "/reports/sales" },
        { text: "Inventory Report", path: "/reports/inventory" },
      ],
    },
    {
      text: "Settings",
      icon: <Settings />,
      children: [
        { text: "Profile Settings", path: "/settings/profile" },
        { text: "System Settings", path: "/settings/system" },
      ],
    },
  ];

  const drawerContent = (
    <>
      {!isMobile && (
        <Toolbar sx={{ justifyContent: collapsed ? "center" : "flex-end" }}>
          <IconButton onClick={() => setCollapsed(!collapsed)}>
            {collapsed ? <MenuIcon /> : <ChevronLeft />}
          </IconButton>
        </Toolbar>
      )}
      <Divider />
      <List>
        {menuItems.map((item) => {
          if (item.children) {
            const isOpen = item.text === "Reports" ? openReports : false;
            return (
              <Box key={item.text}>
                <ListItemButton
                  onClick={() => {
                    if (item.text === "Reports") setOpenReports(!openReports);
                  }}
                  sx={{
                    justifyContent: collapsed ? "center" : "flex-start",
                    px: 2,
                    "&.active": { backgroundColor: "#e8f0fe" },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 0,
                      display: "flex",
                      justifyContent: "center",
                      color: "#0b3d91",
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  {!collapsed && <ListItemText primary={item.text} />}
                  {!collapsed && (isOpen ? <ExpandLess /> : <ExpandMore />)}
                </ListItemButton>
                <Collapse in={isOpen} timeout="auto" unmountOnExit>
                  <List component="div" disablePadding>
                    {item.children.map((child) => (
                      <ListItemButton
                        key={child.text}
                        component={NavLink}
                        to={child.path}
                        sx={{
                          pl: collapsed ? 2 : 4,
                          "&.active": { backgroundColor: "#dfe6f3" },
                        }}
                      >
                        <ListItemIcon
                          sx={{
                            minWidth: 0,
                            display: "flex",
                            justifyContent: "center",
                            color: "#0b3d91",
                          }}
                        >
                          <Folder fontSize="small" />
                        </ListItemIcon>
                        {!collapsed && <ListItemText primary={child.text} />}
                      </ListItemButton>
                    ))}
                  </List>
                </Collapse>
              </Box>
            );
          } else {
            return (
              <Tooltip key={item.text} title={collapsed ? item.text : ""} placement="right">
                <ListItemButton
                  component={NavLink}
                  to={item.path}
                  end={item.path === "/"}
                  sx={{
                    justifyContent: collapsed ? "center" : "flex-start",
                    px: 2,
                    "&.active": { backgroundColor: "#e8f0fe", borderLeft: collapsed ? "none" : "4px solid #0b3d91" },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 0,
                      display: "flex",
                      justifyContent: "center",
                      color: "#0b3d91",
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.text}
                    sx={{
                      opacity: collapsed ? 0 : 1,
                      transition: "opacity 0.2s",
                      ml: collapsed ? 0 : 2,
                    }}
                  />
                </ListItemButton>
              </Tooltip>
            );
          }
        })}
      </List>
    </>
  );

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <CssBaseline />

      {/* ===== Top header ===== */}
      <Box
        sx={{
          backgroundColor: "#fff",
          borderBottom: "4px solid #ff9933",
          px: 3,
          py: 1,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "sticky",
          top: 0,
          zIndex: theme.zIndex.drawer + 2,
          height: `${headerHeight}px`,
        }}
      >
        {/* Left: Logos */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {isMobile && (
            <IconButton onClick={() => setMobileOpen(true)} sx={{ color: "#0b3d91" }}>
              <MenuIcon />
            </IconButton>
          )}
          <img src={emblem} alt="MJ Logo" style={{ height: 50 }} />
          <img src={clientlogo} alt="Client Logo" style={{ height: 45 }} />
        </Box>

        {/* Center: Portal Name */}
        <Typography variant="h6" sx={{ fontWeight: 600, color: "#0b3d91" }}>
          Coal e-Distribution Portal
        </Typography>

        {/* Right: Clock, Language, Profile */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Typography variant="body2">{formattedDateTime}</Typography>
          <Select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            size="small"
            sx={{
              color: "#0b3d91",
              backgroundColor: "#e8f0fe",
              borderRadius: 1,
              "& .MuiSvgIcon-root": { color: "#0b3d91" },
              "& .MuiOutlinedInput-notchedOutline": { border: "none" },
              "& .MuiSelect-select": { py: 0.5, px: 1 },
            }}
          >
            <MuiMenuItem value="English">English</MuiMenuItem>
            <MuiMenuItem value="Hindi">हिन्दी</MuiMenuItem>
          </Select>
          <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
            <Avatar sx={{ bgcolor: "#0b3d91" }} />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={() => setAnchorEl(null)}
          >
            <MenuItem>Profile</MenuItem>
            <MenuItem>Logout</MenuItem>
          </Menu>
        </Box>
      </Box>

      {/* ===== Body ===== */}
      <Box sx={{ display: "flex", flexGrow: 1 }}>
        {/* Mobile drawer */}
        {isMobile && (
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={() => setMobileOpen(false)}
            ModalProps={{ keepMounted: true }}
            sx={{
              "& .MuiDrawer-paper": {
                width: drawerWidth,
                boxSizing: "border-box",
                top: 0,
                paddingTop: `${headerHeight}px`,
              },
            }}
          >
            {drawerContent}
          </Drawer>
        )}

        {/* Desktop drawer */}
        {!isMobile && (
          <Drawer
            variant="permanent"
            sx={{
              width: collapsed ? miniWidth : drawerWidth,
              flexShrink: 0,
              "& .MuiDrawer-paper": {
                width: collapsed ? miniWidth : drawerWidth,
                transition: "width 0.3s",
                overflowX: "hidden",
                position: "fixed",
                top: 0,
                height: "100%",
                boxSizing: "border-box",
                zIndex: theme.zIndex.drawer + 1,
                paddingTop: `${headerHeight}px`,
              },
            }}
          >
            {drawerContent}
          </Drawer>
        )}

        {/* Main content */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 3,
            backgroundColor: "#f4f6f9",
            width: "100%",
            overflowX: "hidden",
            minHeight: `calc(100vh - ${headerHeight}px - 40px)`,
          }}
        >
          <Breadcrumbs sx={{ mb: 2 }}>
            <MuiLink underline="hover" component={NavLink} to="/">
              Home
            </MuiLink>
            <Typography color="text.primary">
              {location.pathname.replace("/", "") || "Dashboard"}
            </Typography>
          </Breadcrumbs>

          <Outlet />
        </Box>
      </Box>

      {/* Footer */}
      <Box sx={{ background: "#0b3d91", color: "#fff", textAlign: "center", py: 1 }}>
        <Typography variant="body2">
          © 2026 Coal e-Distribution Portal | mjunction Services Limited
        </Typography>
      </Box>
    </Box>
  );
}