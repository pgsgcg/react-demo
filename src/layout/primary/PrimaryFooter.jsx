// ------------------------ PrimaryFooter.jsx ------------------------
import React from "react";
import { Box, Typography } from "@mui/material";

export default function PrimaryFooter() {
  return (
    <Box
      sx={{
        backgroundColor: "#f9f9f9",
        borderTop: "2px solid #0b3d91",
        py: 1.5,
        px: 3,
        textAlign: "center",
      }}
    >
      <Typography variant="body2" sx={{ color: "#0b3d91" }}>
        &copy; {new Date().getFullYear()} Coal e-Distribution Portal. All Rights Reserved.
      </Typography>
    </Box>
  );
}