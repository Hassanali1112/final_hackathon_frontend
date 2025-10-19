import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Grid,
  MenuItem,
  CircularProgress,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import api from "../api";
import { Box } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

const genders = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
];

const relations = [
  { value: "father", label: "Father" },
  { value: "mother", label: "Mother" },
  { value: "brother", label: "Brother" },
  { value: "sister", label: "Sister" },
];

const AddEditMemberModal = ({ open, onClose, member, onSaved }) => {
  const { user } = useAuth();
  const defaultForm = {
    name: "",
    age: "",
    gender: "male",
    relation: "",
    bp: "",
    sugar: "",
    temperature: "",
    weight: "",
    notes: "",
    reports: [], // ⬅️ multiple files
  };

  console.log(user);
  const [form, setForm] = useState(defaultForm);
  const [loading, setLoading] = useState(false);
  const isEdit = Boolean(member && member._id);

  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    if (isEdit) {
      setForm({
        ...defaultForm,
        ...member,
        reports: member.reports || [],
      });
    } else {
      setForm(defaultForm);
    }
  }, [member, isEdit, open]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setForm((prev) => ({
      ...prev,
      reports: [...prev.reports, ...files],
    }));
  };

  const removeFile = (index) => {
    setForm((prev) => ({
      ...prev,
      reports: prev.reports.filter((_, i) => i !== index),
    }));
  };

  const validate = () => {
    if (!form.name.trim()) return "Name is required";
    if (!form.relation) return "Relation is required";
    if (!form.age || isNaN(Number(form.age))) return "Valid age is required";
    return null;
  };

  const handleSubmit = async () => {
    const err = validate();
    if (err) {
      alert(err);
      return;
    }

    const formData = new FormData();
    Object.keys(form).forEach((key) => {
      if (key === "reports") {
        form.reports.forEach((file) => formData.append("reports", file));
      } else {
        formData.append(key, form[key]);
      }
    });

    setLoading(true);
    try {
      let res;
      if (isEdit) {
        res = await api.put(
          `http://localhost:6392/api/v1/update-member/${member._id}`,
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
            withCredentials: true,
          }
        );
      } else {
        res = await axios.post(
          "http://localhost:6392/api/v1/add-member",
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
            withCredentials: true,
          }
        );
        console.log("res", res);
      }

      onSaved(res.data);
      onClose();
    } catch (error) {
      console.error(
        "Error adding member:",
        error.response?.data || error.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      fullWidth
      fullScreen={fullScreen}
      maxWidth="sm"
      open={open}
      onClose={() => !loading && onClose()}
      PaperProps={{
        sx: {
          borderRadius: 3,
          overflowY: "auto",
          maxHeight: "90vh",
        },
      }}
    >
      <DialogTitle
        sx={{
          fontWeight: "bold",
          textAlign: "center",
          background: "#1e3a8a",
          color: "white",
        }}
      >
        {isEdit ? "Edit Family Member" : "Add Family Member"}
      </DialogTitle>

      <DialogContent
        dividers
        sx={{
          p: 2,
          maxHeight: "70vh",
          overflowY: "auto",
          bgcolor: "#f9fafb",
        }}
      >
        <Grid container spacing={2}>
          {/* Relation */}
          <Grid item xs={12} sm={6}>
            <TextField
              label="Relation"
              name="relation"
              select
              value={form.relation}
              onChange={handleChange}
              fullWidth
              required
            >
              {relations.map((r) => (
                <MenuItem key={r.value} value={r.value}>
                  {r.label}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          {/* Name */}
          <Grid item xs={12} sm={6}>
            <TextField
              label="Full Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              fullWidth
              required
            />
          </Grid>

          {/* Age */}
          <Grid item xs={12} sm={6}>
            <TextField
              label="Age"
              name="age"
              type="number"
              value={form.age}
              onChange={handleChange}
              fullWidth
              required
            />
          </Grid>

          {/* Gender */}
          <Grid item xs={12} sm={6}>
            <TextField
              label="Gender"
              name="gender"
              select
              value={form.gender}
              onChange={handleChange}
              fullWidth
            >
              {genders.map((g) => (
                <MenuItem key={g.value} value={g.value}>
                  {g.label}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          {/* Health Details */}
          <Grid item xs={12} sm={6}>
            <TextField
              label="Blood Pressure (e.g. 120/80)"
              name="bp"
              value={form.bp}
              onChange={handleChange}
              fullWidth
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              label="Sugar Level (mg/dL)"
              name="sugar"
              value={form.sugar}
              onChange={handleChange}
              fullWidth
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              label="Temperature (°C)"
              name="temperature"
              value={form.temperature}
              onChange={handleChange}
              fullWidth
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              label="Weight (kg)"
              name="weight"
              value={form.weight}
              onChange={handleChange}
              fullWidth
            />
          </Grid>

          {/* Notes */}
          <Grid item xs={12}>
            <TextField
              label="Notes"
              name="notes"
              value={form.notes}
              onChange={handleChange}
              fullWidth
              multiline
              minRows={2}
            />
          </Grid>

          {/* File Upload */}
          <Grid item xs={12}>
            <Typography variant="subtitle1" fontWeight={600}>
              Upload Medical Reports (Images or PDFs)
            </Typography>
            <Button variant="outlined" component="label" sx={{ mt: 1, mb: 1 }}>
              Choose Files
              <input
                type="file"
                accept="image/*,application/pdf"
                multiple
                hidden
                onChange={handleFileChange}
              />
            </Button>

            {/* Preview uploaded files */}
            <Box sx={{ mt: 1 }}>
              {form.reports.length > 0 ? (
                form.reports.map((file, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      p: 1,
                      background: "#e2e8f0",
                      borderRadius: 1,
                      mb: 1,
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{ wordBreak: "break-all", maxWidth: "75%" }}
                    >
                      {file.name}
                    </Typography>
                    <Button
                      color="error"
                      size="small"
                      onClick={() => removeFile(index)}
                    >
                      Remove
                    </Button>
                  </Box>
                ))
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No reports uploaded yet.
                </Typography>
              )}
            </Box>
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} disabled={loading}>
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          color="primary"
          startIcon={loading ? <CircularProgress size={18} /> : null}
        >
          {isEdit ? "Update" : "Save"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddEditMemberModal;
