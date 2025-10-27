// src/pages/MemberDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
  CircularProgress,
  Card,
  CardMedia,
} from "@mui/material";
import axios from "axios";
import { useMembers } from "../context/MemberContext";

const MemberDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const { members } = useMembers();
  console.log("members =>", members)

  

  const fetchMemberDetails = async () => {

    const thisMember = members.filter(member=> member._id === id);

    setMember(...thisMember )
      setLoading(false);

    // try {
    //   const res = await axios.get(
    //     `http://localhost:6392/api/v1/get-member/${id}`,
    //     {
    //       withCredentials: true,
    //     }
    //   );
    //   setMember(res.data.data);
    // } catch (error) {
    //   console.error("Failed to fetch member details:", error);
    // } finally {
    //   setLoading(false);
    // }
  };
  // const { id } = useParams();
  console.log("id", id);
  useEffect(() => {
    fetchMemberDetails();
  }, [id]);

  if (loading) {
    return (
      <Box sx={{ textAlign: "center", mt: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!member) {
    return (
      <Box sx={{ textAlign: "center", mt: 5 }}>
        <Typography color="error">Member not found!</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 800, mx: "auto", mt: 4, p: 3 }}>
      <Typography variant="h4" gutterBottom>
        {member.name}'s Details
      </Typography>

      <Card sx={{ borderRadius: 3, boxShadow: 4, p: 2 }}>
        <Typography variant="h6">Age: {member.age}</Typography>
        <Typography variant="h6">Relation: {member.relation}</Typography>
        <Typography variant="h6">Gender: {member.gender}</Typography>
        <Typography variant="h6">Blood Group: {member.bloodGroup}</Typography>
        <Typography variant="h6">Contact: {member.contact}</Typography>

        {member.medicalReport && (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6" gutterBottom>
              Medical Report
            </Typography>
            <CardMedia
              component="img"
              image={member.medicalReport}
              alt="Medical Report"
              sx={{
                width: "100%",
                maxHeight: 400,
                objectFit: "contain",
                borderRadius: 2,
                border: "1px solid #ddd",
              }}
            />
          </Box>
        )}
      </Card>

      <Button variant="contained" sx={{ mt: 3 }} onClick={() => navigate(-1)}>
        Back
      </Button>
    </Box>
  );
};

export default MemberDetails;
