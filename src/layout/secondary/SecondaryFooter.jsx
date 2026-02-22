// ------------------------ SecondaryFooter.jsx ------------------------
import React from "react";
import { Box, Typography } from "@mui/material";

export default function SecondaryFooter() {
  return (
    <Box
      sx={{
        backgroundColor: "#f9f9f9",
        borderTop: "2px solid #0b3d91",
        py: 1.5,
        textAlign: "center",
      }}
    >
      <Typography variant="body2" sx={{ color: "#0b3d91" }}>
        © {new Date().getFullYear()} Coal e-Distribution Portal. All Rights Reserved.
      </Typography>
    </Box>
  );
}