import React, { useState } from "react";
import { Box, Typography, Paper, Button, Input } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

const UploadReport = () => {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = () => {
    if (!file) return alert("Please select a report to upload!");
    alert(`Report "${file.name}" uploaded successfully!`);
    setFile(null);
  };

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Upload Medical Report
      </Typography>

      <Paper
        elevation={3}
        sx={{
          p: 4,
          textAlign: "center",
          borderRadius: 3,
          backgroundColor: "#f8fafc",
        }}
      >
        <CloudUploadIcon sx={{ fontSize: 60, color: "#2563eb", mb: 2 }} />
        <Typography variant="body1" sx={{ mb: 2 }}>
          Select your medical report (PDF, Image, or Document)
        </Typography>

        <Input
          type="file"
          onChange={handleFileChange}
          sx={{
            display: "block",
            margin: "auto",
            mb: 3,
          }}
        />

        {file && (
          <Typography variant="body2" sx={{ mb: 2 }}>
            Selected: <strong>{file.name}</strong>
          </Typography>
        )}

        <Button
          variant="contained"
          onClick={handleUpload}
          sx={{
            backgroundColor: "#2563eb",
            fontWeight: "bold",
            "&:hover": { backgroundColor: "#1d4ed8" },
          }}
        >
          Upload
        </Button>
      </Paper>
    </Box>
  );
};

export default UploadReport;
