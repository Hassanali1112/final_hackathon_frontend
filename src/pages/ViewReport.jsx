import React from "react";
import { Box, Typography, Paper, Button } from "@mui/material";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";

const ViewReport = () => {
  const sampleReports = [
    { id: 1, name: "Blood Test Report.pdf", date: "2025-10-15" },
    { id: 2, name: "X-Ray Chest.png", date: "2025-09-29" },
  ];

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        View Uploaded Reports
      </Typography>

      {sampleReports.map((report) => (
        <Paper
          key={report.id}
          elevation={2}
          sx={{
            p: 3,
            mb: 2,
            borderRadius: 2,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <PictureAsPdfIcon color="error" />
            <Box>
              <Typography fontWeight="bold">{report.name}</Typography>
              <Typography variant="body2" color="gray">
                Uploaded on {report.date}
              </Typography>
            </Box>
          </Box>

          <Button
            variant="outlined"
            sx={{ borderColor: "#2563eb", color: "#2563eb" }}
          >
            View
          </Button>
        </Paper>
      ))}
    </Box>
  );
};

export default ViewReport;
