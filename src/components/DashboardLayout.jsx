import React, { useState } from "react";
import { Box, Toolbar } from "@mui/material";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { Outlet } from "react-router-dom";

const drawerWidth = 240;

const DashboardLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f5f6fa" }}>
      {/* ===== Topbar ===== */}
      <Topbar handleDrawerToggle={handleDrawerToggle} />

      {/* ===== Sidebar ===== */}
      <Sidebar
        drawerWidth={drawerWidth}
        mobileOpen={mobileOpen}
        handleDrawerToggle={handleDrawerToggle}
      />

      {/* ===== Main Content Area ===== */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, sm: 3 },
          transition: "margin 0.3s ease",
          marginLeft: { sm: `${drawerWidth}px` }, // 👈 ye sabse important line
          width: { xs: "100%", sm: `calc(100% - ${drawerWidth}px)` },
          overflowX: "hidden",
        }}
      >
        {/* Topbar ke niche thoda space dene ke liye */}
        <Toolbar />

        {/* 👇 Pages yahan load honge */}
        <Outlet />
      </Box>
    </Box>
  );
};

export default DashboardLayout;
