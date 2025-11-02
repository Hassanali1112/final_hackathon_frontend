
import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Button,
  CircularProgress,
  Snackbar,
  Alert,
  Divider,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import axios from "axios";
import { useAuth } from "../context";

const UploadReport = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [aiData, setAiData] = useState(null);
  const [feedback, setFeedback] = useState({
    open: false,
    type: "",
    message: "",
  });

  const { user } = useAuth();

  // ✅ Allowed file types
  const allowedTypes = ["application/pdf", "image/png", "image/jpeg", "image/jpg"];

  const handleFileChange = (e) => {
    const selected = e.target.files[0];

    if (selected && !allowedTypes.includes(selected.type)) {
      setFeedback({
        open: true,
        type: "error",
        message: "Only PDF or Image files are allowed!",
      });
      e.target.value = null;
      setFile(null);
      return;
    }

    setFile(selected);
  };

  const handleUpload = async () => {
    if (!file) {
      setFeedback({
        open: true,
        type: "error",
        message: "Please select a valid report to upload!",
      });
      return;
    }

    const formData = new FormData();
    formData.append("report", file);
    formData.append("userId", user._id);
    formData.append("fileType", file.type);

    try {
      setLoading(true);
      const res = await axios.post(
        "http://localhost:6392/api/v1/report/upload",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      const data = res.data?.data;
      setAiData(data);

      setFeedback({
        open: true,
        type: "success",
        message: "Report uploaded and analyzed successfully!",
      });

      console.log("AI Response:", data);
      setFile(null);
    } catch (error) {
      console.error("Upload error:", error);
      setFeedback({
        open: true,
        type: "error",
        message: error.response?.data?.message || "Upload failed!",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 700, mx: "auto", mt: 6, p: 2 }}>
      <Typography variant="h5" fontWeight="bold" textAlign="center" gutterBottom>
        Upload Medical Report
      </Typography>

      {/* Upload Card */}
      <Paper
        elevation={3}
        sx={{
          p: 4,
          textAlign: "center",
          borderRadius: 3,
          bgcolor: "#f8fafc",
        }}
      >
        <CloudUploadIcon sx={{ fontSize: 60, color: "#2563eb", mb: 2 }} />
        <Typography variant="body1" sx={{ mb: 2 }}>
          Select your medical report (PDF or Image)
        </Typography>

        <Button variant="outlined" component="label" sx={{ mb: 2 }}>
          Choose File
          <input
            type="file"
            hidden
            onChange={handleFileChange}
            accept=".pdf,image/*"
          />
        </Button>

        {file && (
          <Typography variant="body2" sx={{ mb: 2, color: "#475569" }}>
            Selected: <strong>{file.name}</strong> ({file.type})
          </Typography>
        )}

        <Button
          variant="contained"
          onClick={handleUpload}
          disabled={loading}
          sx={{
            backgroundColor: "#2563eb",
            fontWeight: "bold",
            "&:hover": { backgroundColor: "#1d4ed8" },
          }}
          startIcon={loading && <CircularProgress size={18} color="inherit" />}
        >
          {loading ? "Uploading..." : "Upload"}
        </Button>
      </Paper>

      {/* ✅ AI Response Display */}
      {aiData && (
        <Paper
          elevation={4}
          sx={{
            mt: 5,
            p: 3,
            borderRadius: 3,
            bgcolor: "#f1f5f9",
          }}
        >
          <Typography variant="h6" color="primary" gutterBottom>
            AI Generated Summary
          </Typography>
          <Typography
            variant="body2"
            sx={{
              whiteSpace: "pre-wrap",
              lineHeight: 1.6,
              color: "#334155",
              mb: 2,
            }}
          >
            {aiData.aiSummary}
          </Typography>

          <Divider sx={{ my: 2 }} />

          <Typography variant="body2" color="text.secondary" gutterBottom>
            Uploaded on: {new Date(aiData.createdAt).toLocaleString()}
          </Typography>

          {/* ✅ Show uploaded file */}
          {aiData.fileUrl && (
            <Box sx={{ mt: 2, textAlign: "center" }}>
              {aiData.type.includes("pdf") ? (
                <a
                  href={aiData.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    textDecoration: "none",
                    color: "#2563eb",
                    fontWeight: "bold",
                  }}
                >
                  View Uploaded PDF
                </a>
              ) : (
                <img
                  src={aiData.fileUrl}
                  alt="Uploaded Report"
                  style={{
                    width: "100%",
                    maxHeight: 400,
                    objectFit: "contain",
                    borderRadius: 8,
                    border: "1px solid #ccc",
                  }}
                />
              )}
            </Box>
          )}
        </Paper>
      )}

      {/* Snackbar Feedback */}
      <Snackbar
        open={feedback.open}
        autoHideDuration={3000}
        onClose={() => setFeedback({ ...feedback, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity={feedback.type}>{feedback.message}</Alert>
      </Snackbar>
    </Box>
  );
};

export default UploadReport;
