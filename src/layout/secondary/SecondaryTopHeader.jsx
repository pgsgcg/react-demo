// ------------------------ TopHeader.jsx ------------------------
import React, { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";

import spLogo from "../../assets/mj-logo.png";      // Service Provider
import clientLogo from "../../assets/bsmc-logo-final.png"; // Client Logo

export default function SecondaryTopHeader() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = currentTime.toLocaleString("en-IN", {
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
        py: 1,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      {/* Left Logos */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <img src={spLogo} alt="Service Provider" style={{ height: 45 }} />
        <img src={clientLogo} alt="Client" style={{ height: 40 }} />
      </Box>

      {/* Project Name */}
      <Typography
        variant="h6"
        sx={{
          fontWeight: 600,
          color: "#0b3d91",
          textTransform: "uppercase",
        }}
      >
        Coal e-Distribution Portal
      </Typography>

      {/* Date & Time */}
      <Typography variant="body2" sx={{ color: "#0b3d91" }}>
        {formattedDate}
      </Typography>
    </Box>
  );
}