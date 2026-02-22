// ------------------------ PrimaryBreadcrumb.jsx ------------------------
import React from "react";
import { Breadcrumbs, Typography, Link as MuiLink } from "@mui/material";
import { NavLink, useLocation } from "react-router-dom";

const routeNameMap = {
  "": "Dashboard",
  reports: "Reports",
  sales: "Sales Report",
  inventory: "Inventory Report",
  settings: "Settings",
  profile: "Profile Settings",
  system: "System Settings",
};

export default function PrimaryBreadcrumb() {
  const location = useLocation();
  const pathSegments = location.pathname.split("/").filter(Boolean);

  return (
    <Breadcrumbs
      sx={{
        mb: 1,
        p: 1.5,
        backgroundColor: "#f0f0f0",
        borderRadius: 1,
        mt: 0,
      }}
    >
      <MuiLink underline="hover" component={NavLink} to="/">
        Home
      </MuiLink>
      {pathSegments.map((segment, index) => {
        const isLast = index === pathSegments.length - 1;
        const to = "/" + pathSegments.slice(0, index + 1).join("/");
        const name = routeNameMap[segment] || segment;

        return isLast ? (
          <Typography key={to} color="text.primary">
            {name}
          </Typography>
        ) : (
          <MuiLink key={to} underline="hover" component={NavLink} to={to}>
            {name}
          </MuiLink>
        );
      })}
    </Breadcrumbs>
  );
}