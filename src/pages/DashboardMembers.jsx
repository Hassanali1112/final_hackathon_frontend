// import React, { useEffect, useState } from "react";
// import {
//   Box,
//   Grid,
//   Typography,
//   Button,
//   Stack,
//   Dialog,
//   DialogTitle,
//   DialogActions,
//   CircularProgress,
// } from "@mui/material";
// import AddIcon from "@mui/icons-material/Add";
// import { useAuth } from "../context/AuthContext";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import AddEditMemberModal from "../components/AddEditMemberModal";
// import MemberCard from "../components/MemberCard";
// import { useMembers } from "../context/MemberContext";

// const DashboardMembers = () => {
//   const [loading, setLoading] = useState(false);
//   const [modalOpen, setModalOpen] = useState(false);
//   const [editingMember, setEditingMember] = useState(null);
//   const [confirmOpen, setConfirmOpen] = useState(false);
//   const [memberToDelete, setMemberToDelete] = useState(null);

//   const { user } = useAuth();
//   const navigate = useNavigate();
//   const { members, setMembers } = useMembers();

//   // ✅ Redirect user if not logged in
//   useEffect(() => {
//     if (!user) navigate("/login");
//   }, [user, navigate]);

//   // ✅ Fetch members and store in context + localStorage
//   // const fetchMembers = async () => {
//   //   setLoading(true);
//   //   try {
//   //     const res = await axios.get(
//   //       "http://localhost:6392/api/v1/get-all-members",
//   //       { withCredentials: true }
//   //     );
//   //     setMembers(res.data.data || []);
//   //   } catch (err) {
//   //     console.error("Failed to load members:", err);
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };
//   // useEffect(() => {
//   //   fetchMembers();
//   // }, []);

//   // useEffect(() => {
//   //   if (members.length === 0) fetchMembers();
//   // }, []);

//   const handleAddClick = () => {
//     setEditingMember(null);
//     setModalOpen(true);
//   };

//   const handleEdit = (member) => {
//     setEditingMember(member);
//     setModalOpen(true);
//   };

//   const handleView = (member) => {
//     navigate(`/dashboard/member/${member._id}`);
//   };

//   const handleSaved = () => {
//     fetchMembers();
//   };

//   const handleDelete = (member) => {
//     setMemberToDelete(member);
//     setConfirmOpen(true);
//   };

//   const confirmDelete = async () => {
//     try {
//       await axios.delete(
//         `http://localhost:6392/api/v1/delete-member/${memberToDelete._id}`,
//         { withCredentials: true }
//       );
//       setConfirmOpen(false);
//       setMemberToDelete(null);
//       fetchMembers();
//     } catch (err) {
//       console.error("Delete failed:", err);
//     }
//   };

//   return (
//     <Box sx={{ p: { xs: 2, md: 4 } }}>
//       {/* ✅ Header */}
//       <Stack
//         direction={{ xs: "column", sm: "row" }}
//         justifyContent="space-between"
//         alignItems={{ xs: "stretch", sm: "center" }}
//         spacing={2}
//         mb={4}
//       >
//         <Typography variant="h4" fontWeight="bold">
//           Family Members
//         </Typography>

//         <Stack direction="row" spacing={2} alignItems="center">
//           <Typography variant="subtitle1" color="text.secondary">
//             Total: {members.length}
//           </Typography>
//           <Button
//             variant="contained"
//             startIcon={<AddIcon />}
//             onClick={handleAddClick}
//             sx={{ textTransform: "none", fontWeight: "bold" }}
//           >
//             Add Member
//           </Button>
//         </Stack>
//       </Stack>

//       {/* ✅ Loading or Cards */}
//       {loading ? (
//         <Box sx={{ display: "flex", justifyContent: "center", height: "60vh" }}>
//           <CircularProgress />
//         </Box>
//       ) : members.length === 0 ? (
//         <Typography textAlign="center" color="text.secondary">
//           No members added yet. Click “Add Member” to start.
//         </Typography>
//       ) : (
//         <Grid container spacing={3}>
//           {members.map((m) => (
//             <Grid item xs={12} sm={6} md={4} lg={3} key={m._id}>
//               <MemberCard
//                 member={m}
//                 onEdit={handleEdit}
//                 onDelete={handleDelete}
//                 onView={handleView}
//               />
//             </Grid>
//           ))}
//         </Grid>
//       )}

//       {/* ✅ Add/Edit Modal */}
//       <AddEditMemberModal
//         open={modalOpen}
//         onClose={() => setModalOpen(false)}
//         member={editingMember}
//         onSaved={handleSaved}
//       />

//       {/* ✅ Delete Dialog */}
//       <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
//         <DialogTitle>
//           Are you sure you want to delete{" "}
//           <b>{memberToDelete?.name || "this member"}</b>?
//         </DialogTitle>
//         <DialogActions>
//           <Button onClick={() => setConfirmOpen(false)}>Cancel</Button>
//           <Button color="error" onClick={confirmDelete}>
//             Delete
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//   );
// };

// export default DashboardMembers;

import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Typography,
  Button,
  Stack,
  Dialog,
  DialogTitle,
  DialogActions,
  CircularProgress,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import AddEditMemberModal from "../components/AddEditMemberModal";
import MemberCard from "../components/MemberCard";
import { useMembers } from "../context/MemberContext";

const DashboardMembers = () => {
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [memberToDelete, setMemberToDelete] = useState(null);

  const { user } = useAuth();
  const navigate = useNavigate();
  const { members, setMembers } = useMembers();

  // ✅ Redirect user if not logged in
  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  // ✅ Fetch members from API with localStorage fallback
  const fetchMembers = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        "http://localhost:6392/api/v1/get-all-members",
        { withCredentials: true }
      );
      const data = res.data.data || [];
      setMembers(data);
      localStorage.setItem("members", JSON.stringify(data)); // save API result
    } catch (err) {
      console.error(
        "Failed to load members from API, using localStorage fallback:",
        err
      );
      const saved = localStorage.getItem("members");
      setMembers(saved ? JSON.parse(saved) : []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  // ✅ Modal handlers
  const handleAddClick = () => {
    setEditingMember(null);
    setModalOpen(true);
  };

  const handleEdit = (member) => {
    setEditingMember(member);
    setModalOpen(true);
  };

  const handleView = (member) => {
    navigate(`/dashboard/member/${member._id}`);
  };

  const handleSaved = () => {
    fetchMembers();
  };

  // ✅ Delete handlers
  const handleDelete = (member) => {
    setMemberToDelete(member);
    setConfirmOpen(true);
  };

  const confirmDelete = async () => {
    try {
      await axios.delete(
        `http://localhost:6392/api/v1/delete-member/${memberToDelete._id}`,
        { withCredentials: true }
      );
      setConfirmOpen(false);
      setMemberToDelete(null);
      fetchMembers();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 } }}>
      {/* Header */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "stretch", sm: "center" }}
        spacing={2}
        mb={4}
      >
        <Typography variant="h4" fontWeight="bold">
          Family Members
        </Typography>

        <Stack direction="row" spacing={2} alignItems="center">
          <Typography variant="subtitle1" color="text.secondary">
            Total: {members.length}
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleAddClick}
            sx={{ textTransform: "none", fontWeight: "bold" }}
          >
            Add Member
          </Button>
        </Stack>
      </Stack>

      {/* Loading or Cards */}
      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", height: "60vh" }}>
          <CircularProgress />
        </Box>
      ) : members.length === 0 ? (
        <Typography textAlign="center" color="text.secondary">
          No members added yet. Click “Add Member” to start.
        </Typography>
      ) : (
        <Grid container spacing={3}>
          {members.map((m) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={m._id}>
              <MemberCard
                member={m}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onView={handleView}
              />
            </Grid>
          ))}
        </Grid>
      )}

      {/* Add/Edit Modal */}
      <AddEditMemberModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        member={editingMember}
        onSaved={handleSaved}
      />

      {/* Delete Dialog */}
      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <DialogTitle>
          Are you sure you want to delete{" "}
          <b>{memberToDelete?.name || "this member"}</b>?
        </DialogTitle>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)}>Cancel</Button>
          <Button color="error" onClick={confirmDelete}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default DashboardMembers;
