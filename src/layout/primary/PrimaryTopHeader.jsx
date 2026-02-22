// ------------------------ PrimaryTopHeader.jsx ------------------------
import React, { useState, useEffect } from "react";
import { Box, Typography, IconButton, Select, MenuItem, Avatar, Menu } from "@mui/material";
import { Menu as MenuIcon } from "@mui/icons-material";

import emblem from "../../assets/mj-logo.png";
import clientlogo from "../../assets/bsmc-logo-final.png";

const headerHeight = 70; // PSU style

export default function PrimaryTopHeader({ isMobile, onMobileMenuClick }) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [language, setLanguage] = useState("English");
  const [anchorEl, setAnchorEl] = useState(null);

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

  return (
    <Box
      sx={{
        backgroundColor: "#f9f9f9",
        borderBottom: "3px solid #0b3d91",
        px: 3,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 1300,
        height: `${headerHeight}px`,
      }}
    >
      {/* Left: Hamburger + logos */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        {isMobile && (
          <IconButton onClick={onMobileMenuClick} sx={{ color: "#0b3d91" }}>
            <MenuIcon />
          </IconButton>
        )}
        <img src={emblem} alt="MJ Logo" style={{ height: 50 }} />
        <img src={clientlogo} alt="Client Logo" style={{ height: 40 }} />
      </Box>

      {/* Center: Portal Name */}
      <Typography variant="h6" sx={{ fontWeight: 600, color: "#0b3d91", letterSpacing: 0.5 }}>
        Coal e-Distribution Portal
      </Typography>

      {/* Right: Clock, Language, Profile */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <Typography variant="body2" sx={{ fontFamily: "Roboto, sans-serif", color: "#0b3d91" }}>
          {formattedDateTime}
        </Typography>

        <Select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          size="small"
          sx={{
            color: "#0b3d91",
            backgroundColor: "#e3eafc",
            borderRadius: 1,
            fontSize: "0.85rem",
            "& .MuiSvgIcon-root": { color: "#0b3d91" },
            "& .MuiOutlinedInput-notchedOutline": { border: "none" },
            "& .MuiSelect-select": { py: 0.5, px: 1 },
          }}
        >
          <MenuItem value="English">English</MenuItem>
          <MenuItem value="Hindi">हिन्दी</MenuItem>
        </Select>

        <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
          <Avatar sx={{ bgcolor: "#0b3d91", width: 32, height: 32, fontSize: 14 }}>A</Avatar>
        </IconButton>
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
          PaperProps={{ sx: { minWidth: 150, py: 1, borderRadius: 1 } }}
        >
          <MenuItem sx={{ fontSize: "0.875rem" }}>Profile</MenuItem>
          <MenuItem sx={{ fontSize: "0.875rem" }}>Logout</MenuItem>
        </Menu>
      </Box>
    </Box>
  );
}

export { headerHeight };