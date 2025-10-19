import React from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  Box,
} from "@mui/material";
import { Link } from "react-router-dom";

const Sidebar = ({ drawerWidth, mobileOpen, handleDrawerToggle }) => {
  const menuItems = [
    { text: "Dashboard", path: "/dashboard" },
    { text: "Upload Report", path: "/dashboard/upload-report" },
    { text: "Add Manual Vitals", path: "/dashboard/add-manual-vitals" },
    { text: "View Report", path: "/dashboard/view-report" },
    { text: "Timeline View", path: "/dashboard/timeline-view" },
  ];

  const drawerContent = (
    <Box
      sx={{
        textAlign: "center",
        color: "white",
      }}
      onClick={() => handleDrawerToggle()} // 👈 close sidebar jab user kahin bhi click kare
    >
      <List>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.text}
            component={Link}
            to={item.path}
            sx={{
              "&:hover": {
                backgroundColor: "#112240",
              },
              textAlign: "left",
            }}
          >
            <ListItemText primary={item.text} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", sm: "none" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: drawerWidth,
            backgroundColor: "#0a1930",
            color: "white",
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Desktop Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", sm: "block" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: drawerWidth,
            backgroundColor: "#0a1930",
            color: "white",
          },
        }}
        open
      >
        <Toolbar />
        {drawerContent}
      </Drawer>
    </>
  );
};

export default Sidebar;
