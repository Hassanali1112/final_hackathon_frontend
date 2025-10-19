import React from "react";
import {
  Card,
  CardContent,
  Typography,
  CardActions,
  Button,
  Box,
} from "@mui/material";

const MemberCard = ({ member, onEdit, onDelete, onView }) => {
  return (
    <Card
      sx={{
        borderRadius: 3,
        boxShadow: 3,
        transition: "0.3s",
        "&:hover": { boxShadow: 6, transform: "translateY(-4px)" },
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <CardContent>
        <Typography variant="h6" gutterBottom fontWeight={600}>
          {member.name}
        </Typography>
        <Typography color="text.secondary">Age: {member.age}</Typography>
        <Typography color="text.secondary">
          Relation: {member.relation}
        </Typography>
      </CardContent>

      <CardActions
        sx={{
          justifyContent: "space-between",
          p: 2,
          pt: 0,
        }}
      >
        <Box>
          <Button
            variant="outlined"
            size="small"
            onClick={() => onEdit(member)}
          >
            Edit
          </Button>
          <Button
            variant="outlined"
            color="error"
            size="small"
            onClick={() => onDelete(member)}
            sx={{ ml: 1 }}
          >
            Delete
          </Button>
        </Box>

        <Button variant="contained" size="small" onClick={() => onView(member)}>
          View
        </Button>
      </CardActions>
    </Card>
  );
};

export default MemberCard;
