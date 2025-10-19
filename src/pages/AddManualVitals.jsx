import React, { useState } from "react";
import { Box, Typography, TextField, Grid, Paper, Button } from "@mui/material";

const AddManualVitals = () => {
  const [vitals, setVitals] = useState({
    temperature: "",
    bloodPressure: "",
    heartRate: "",
    sugarLevel: "",
  });

  const handleChange = (e) => {
    setVitals({ ...vitals, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    alert("Vitals added successfully!");
    setVitals({
      temperature: "",
      bloodPressure: "",
      heartRate: "",
      sugarLevel: "",
    });
  };

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Add Manual Vitals
      </Typography>

      <Paper sx={{ p: 4, borderRadius: 3, maxWidth: 600, mx: "auto" }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Temperature (°C)"
              name="temperature"
              value={vitals.temperature}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Blood Pressure (mmHg)"
              name="bloodPressure"
              value={vitals.bloodPressure}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Heart Rate (bpm)"
              name="heartRate"
              value={vitals.heartRate}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Sugar Level (mg/dL)"
              name="sugarLevel"
              value={vitals.sugarLevel}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12} textAlign="center">
            <Button
              variant="contained"
              sx={{
                mt: 2,
                backgroundColor: "#16a34a",
                fontWeight: "bold",
                "&:hover": { backgroundColor: "#15803d" },
              }}
              onClick={handleSubmit}
            >
              Save Vitals
            </Button>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default AddManualVitals;
