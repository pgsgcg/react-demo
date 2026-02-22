// ------------------------ PrimaryLeftNavbar.jsx ------------------------
import React, { useState } from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  Divider,
  IconButton,
  Tooltip,
} from "@mui/material";
import { Menu as MenuIcon, ChevronLeft, ExpandLess, ExpandMore } from "@mui/icons-material";
import { NavLink } from "react-router-dom";
import adminMenuItems from "./../menu/bsmc/adminMenuItems";

const drawerWidth = 240;
const miniWidth = 72;

export default function PrimaryLeftNavbar({ collapsed, setCollapsed, isMobile, mobileOpen, onMobileClose, headerHeight }) {
  const [openReports, setOpenReports] = useState(false);

  const drawerContent = (
    <>
      {!isMobile && (
        <IconButton onClick={() => setCollapsed(!collapsed)} sx={{ m: 1 }}>
          {collapsed ? <MenuIcon /> : <ChevronLeft />}
        </IconButton>
      )}
      <Divider />
      <List>
        {adminMenuItems.map((item) => {
          const IconComponent = item.icon;
          if (item.children) {
            const isOpen = item.text === "Reports" ? openReports : false;
            return (
              <React.Fragment key={item.text}>
                <ListItemButton
                  onClick={() => setOpenReports(!openReports)}
                  sx={{ justifyContent: collapsed ? "center" : "flex-start", px: 2 }}
                >
                  <ListItemIcon sx={{ minWidth: 0, display: "flex", justifyContent: "center", color: "#0b3d91" }}>
                    <IconComponent />
                  </ListItemIcon>
                  {!collapsed && (
                    <>
                      <ListItemText primary={item.text} />
                      {isOpen ? <ExpandLess /> : <ExpandMore />}
                    </>
                  )}
                </ListItemButton>
                <Collapse in={isOpen} timeout="auto" unmountOnExit>
                  <List component="div" disablePadding>
                    {item.children.map((child) => {
                      const ChildIcon = child.icon;
                      return (
                        <ListItemButton
                          key={child.text}
                          component={NavLink}
                          to={child.path}
                          sx={{ pl: collapsed ? 2 : 4 }}
                        >
                          <ListItemIcon sx={{ minWidth: 0, display: "flex", justifyContent: "center", color: "#0b3d91" }}>
                            <ChildIcon fontSize="small" />
                          </ListItemIcon>
                          {!collapsed && <ListItemText primary={child.text} />}
                        </ListItemButton>
                      );
                    })}
                  </List>
                </Collapse>
              </React.Fragment>
            );
          } else {
            return (
              <Tooltip key={item.text} title={collapsed ? item.text : ""} placement="right">
                <ListItemButton component={NavLink} to={item.path} sx={{ justifyContent: collapsed ? "center" : "flex-start", px: 2 }}>
                  <ListItemIcon sx={{ minWidth: 0, display: "flex", justifyContent: "center", color: "#0b3d91" }}>
                    <IconComponent />
                  </ListItemIcon>
                  {!collapsed && <ListItemText primary={item.text} />}
                </ListItemButton>
              </Tooltip>
            );
          }
        })}
      </List>
    </>
  );

  return (
    <>
      {isMobile && (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={onMobileClose}
          ModalProps={{ keepMounted: true }}
          sx={{ "& .MuiDrawer-paper": { width: drawerWidth, top: 0, paddingTop: `${headerHeight}px` } }}
        >
          {drawerContent}
        </Drawer>
      )}
      {!isMobile && (
        <Drawer
          variant="permanent"
          sx={{
            width: collapsed ? miniWidth : drawerWidth,
            flexShrink: 0,
            "& .MuiDrawer-paper": {
              width: collapsed ? miniWidth : drawerWidth,
              overflowX: "hidden",
              position: "fixed",
              top: 0,
              height: "100%",
              boxSizing: "border-box",
              paddingTop: `${headerHeight}px`,
              transition: "width 0.3s",
            },
          }}
        >
          {drawerContent}
        </Drawer>
      )}
    </>
  );
}