import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Button,
  Box,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const Topbar = ({ handleDrawerToggle }) => {
  const { logout } = useAuth();
  const logoutHandler = async () => {
    console.log("logout clicked");
    logout();
    // const response = await axios.post(
    //   "http://localhost:6392/api/v1/auth/logout",
    //   null,
    //   {
    //     withCredentials: true,
    //   }
    // );

    // console.log(response);
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1, // ensures above sidebar
        backgroundColor: "#1e3a8a",
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        {/* Left side */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          {/* Hamburger menu only for mobile */}
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: "none" } }}
          >
            <MenuIcon />
          </IconButton>

          <Typography
            variant="h6"
            noWrap
            sx={{
              fontWeight: 600,
              fontSize: { xs: "1rem", sm: "1.25rem" },
            }}
          >
            Hackathon Dashboard
          </Typography>
        </Box>

        {/* Right side */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 1, sm: 2 },
            flexWrap: "wrap",
          }}
        >
          <Typography
            variant="body2"
            sx={{ display: { xs: "none", sm: "block" } }}
          >
            hassanali0111272@gmail.com
          </Typography>
          <Button
            variant="contained"
            color="error"
            size="small"
            sx={{ fontWeight: "bold" }}
            onClick={logoutHandler}
          >
            LOGOUT
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Topbar;
