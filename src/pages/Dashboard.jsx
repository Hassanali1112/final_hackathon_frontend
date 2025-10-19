import React from "react";
import { Typography, Paper, Box, Grid } from "@mui/material";
import Layout from "../components/DashboardLayout";

const Dashboard = () => {
  const cards = [
    { title: "Users", value: "1,234", color: "#3b82f6" },
    { title: "Revenue", value: "$12,340", color: "#10b981" },
    { title: "Projects", value: "45", color: "#f59e0b" },
    { title: "Errors", value: "3", color: "#ef4444" },
  ];

  return (
    <>
      <Typography variant="h4" gutterBottom>
        Dashboard Overview
      </Typography>

      <Grid container spacing={3}>
        {cards.map((card, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Paper
              elevation={4}
              sx={{
                p: 3,
                borderRadius: 3,
                textAlign: "center",
                color: "#fff",
                background: card.color,
                "&:hover": {
                  transform: "translateY(-5px)",
                  transition: "0.3s ease",
                },
              }}
            >
              <Typography variant="h6">{card.title}</Typography>
              <Typography variant="h4" fontWeight="bold">
                {card.value}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default Dashboard;
