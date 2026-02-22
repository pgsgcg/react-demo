// ------------------------ PrimaryLayout.jsx ------------------------
import React from "react";
import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";

import TopHeader from "./SecondaryTopHeader";
import TopNavbar from "./SecondaryTopNavbar";
import Footer from "./SecondaryFooter";

export default function SecondaryLayout() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
      }}
    >
      {/* Header */}
      <TopHeader />

      {/* Top Navbar */}
      <TopNavbar />

      {/* Body */}
      <Box
        sx={{
          flexGrow: 1,
          p: 3,
          backgroundColor: "#f4f6f9",
        }}
      >
        <Outlet />
      </Box>

      {/* Footer */}
      <Footer />
    </Box>
  );
}