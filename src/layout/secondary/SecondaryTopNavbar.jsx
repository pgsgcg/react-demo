// ------------------------ SecondaryTopNavbar.jsx ------------------------
import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Button,
  Menu,
  MenuItem,
  Box,
  IconButton,
  Avatar,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { NavLink, useNavigate } from "react-router-dom";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import LogoutIcon from "@mui/icons-material/Logout";
import PersonIcon from "@mui/icons-material/Person";

import menuItems from "../menu/wbmdcl/adminMenuItems";

export default function SecondaryTopNavbar() {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const [profileAnchor, setProfileAnchor] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  const handleMenuOpen = (event, item) => {
    setAnchorEl(event.currentTarget);
    setActiveMenu(item);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setActiveMenu(null);
  };

  const handleNavigate = (path) => {
    navigate(path);
    handleClose();
  };

  return (
    <AppBar position="static" sx={{ backgroundColor: "#0b3d91" }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        
        {/* LEFT SIDE MENU */}
        <Box sx={{ display: "flex", gap: 2 }}>
          {menuItems.map((item) => {
            const IconComponent = item.icon;

            if (item.children) {
              return (
                <Box key={item.label}>
                  <Button
                    onClick={(e) => handleMenuOpen(e, item)}
                    sx={{ color: "#fff", textTransform: "none" }}
                    startIcon={<IconComponent fontSize="small" />}
                    endIcon={<KeyboardArrowDownIcon />}
                  >
                    {item.label}
                  </Button>

                  <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl) && activeMenu?.label === item.label}
                    onClose={handleClose}
                  >
                    {item.children.map((child) => {
                      const ChildIcon = child.icon;
                      return (
                        <MenuItem
                          key={child.label}
                          onClick={() => handleNavigate(child.path)}
                        >
                          <ListItemIcon>
                            <ChildIcon fontSize="small" />
                          </ListItemIcon>
                          <ListItemText>{child.label}</ListItemText>
                        </MenuItem>
                      );
                    })}
                  </Menu>
                </Box>
              );
            }

            return (
              <Button
                key={item.label}
                component={NavLink}
                to={item.path}
                sx={{
                  color: "#fff",
                  textTransform: "none",
                  "&.active": { backgroundColor: "#08306b" },
                }}
                startIcon={<IconComponent fontSize="small" />}
              >
                {item.label}
              </Button>
            );
          })}
        </Box>

        {/* RIGHT SIDE PROFILE */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <IconButton
            onClick={(e) => setProfileAnchor(e.currentTarget)}
            sx={{ color: "#fff" }}
          >
            <Avatar sx={{ width: 32, height: 32, fontSize: 14, bgcolor: "#1976d2" }}>
              A
            </Avatar>
          </IconButton>

          <Menu
            anchorEl={profileAnchor}
            open={Boolean(profileAnchor)}
            onClose={() => setProfileAnchor(null)}
          >
            <MenuItem onClick={() => navigate("/profile")}>
              <ListItemIcon>
                <PersonIcon fontSize="small" />
              </ListItemIcon>
              Profile
            </MenuItem>

            <MenuItem onClick={() => console.log("Logout logic here")}>
              <ListItemIcon>
                <LogoutIcon fontSize="small" />
              </ListItemIcon>
              Logout
            </MenuItem>
          </Menu>
        </Box>

      </Toolbar>
    </AppBar>
  );
}