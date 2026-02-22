import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { CssBaseline } from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "#0b3d91" },   // Government Blue
    secondary: { main: "#ff9933" }  // Saffron Accent
  },
  typography: {
    fontFamily: "Roboto, sans-serif",
  }
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <BrowserRouter basename="/coal-distribution">
      <App />
    </BrowserRouter>
  </ThemeProvider>
);