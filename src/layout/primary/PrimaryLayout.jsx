// ------------------------ PrimaryLayout.jsx ------------------------
import React, { useState } from "react";
import { Box, useTheme, useMediaQuery } from "@mui/material";
import { Outlet } from "react-router-dom";

import PrimaryTopHeader, { headerHeight } from "./PrimaryTopHeader";
import PrimaryLeftNavbar from "./PrimaryLeftNavbar";
import PrimaryFooter from "./PrimaryFooter";
import PrimaryBreadcrumb from "./PrimaryBreadcrumb";

const drawerWidth = 240;
const miniWidth = 72;

export default function PrimaryLayout() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarWidth = collapsed ? miniWidth : drawerWidth;

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: `${!isMobile ? sidebarWidth : 0}px 1fr`,
        gridTemplateRows: `${headerHeight}px 1fr auto`,
        minHeight: "100vh",
      }}
    >
      {/* Top Header */}
      <Box gridColumn="1 / -1" gridRow="1 / 2" zIndex={theme.zIndex.drawer + 2}>
        <PrimaryTopHeader isMobile={isMobile} onMobileMenuClick={() => setMobileOpen(true)} />
      </Box>

      {/* Sidebar */}
      <Box
        gridColumn="1 / 2"
        gridRow="2 / 3"
        height="100%"
        position={!isMobile ? "sticky" : "absolute"}
        top={headerHeight}
        zIndex={!isMobile ? theme.zIndex.drawer + 1 : theme.zIndex.drawer}
      >
        <PrimaryLeftNavbar
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          isMobile={isMobile}
          mobileOpen={mobileOpen}
          onMobileClose={() => setMobileOpen(false)}
          headerHeight={headerHeight}
        />
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        gridColumn="2 / 3"
        gridRow="2 / 3"
        p={2}
        backgroundColor="#f4f6f9"
        overflowX="hidden"
      >
        <PrimaryBreadcrumb />
        <Outlet />
      </Box>

      {/* Footer */}
      <Box gridColumn="1 / -1" gridRow="3 / 4">
        <PrimaryFooter />
      </Box>
    </Box>
  );
}