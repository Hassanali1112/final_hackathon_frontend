import React from "react";
import { Box, Typography, Paper, Stepper, Step, StepLabel } from "@mui/material";

const TimelineView = () => {
  const steps = [
    "Report Uploaded",
    "AI Analysis Completed",
    "Doctor Review Pending",
    "Report Summary Generated",
  ];

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Health Timeline View
      </Typography>

      <Paper sx={{ p: 4, borderRadius: 3 }}>
        <Stepper orientation="vertical" activeStep={steps.length - 1}>
          {steps.map((label, index) => (
            <Step key={index}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Paper>
    </Box>
  );
};

export default TimelineView;
