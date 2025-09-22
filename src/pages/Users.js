import React, { useState } from "react";
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Box, Button, TextField, Typography, Checkbox, Dialog,
  DialogTitle, DialogContent, DialogActions, IconButton
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { addUser, deleteUser, editUser } from "../redux/features/userSlice";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import PersonAddAltIcon from "@mui/icons-material/PersonAddAlt";
import DeleteSweepIcon from "@mui/icons-material/DeleteSweep";

function Users() {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.users.items);

  // form state
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    nationalId: "",
    dob: "",
  });
  const [errors, setErrors] = useState({});
  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState(null);

  // filters state
  const [filters, setFilters] = useState({
    id: "",
    name: "",
    email: "",
    nationalId: "",
    dob: "",
  });

  const [selectedUsers, setSelectedUsers] = useState([]);

  // validation of the form
  const validateForm = () => {
    const newErrors = {};
    if (!newUser.name.trim()) newErrors.name = "Name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newUser.email))
      newErrors.email = "Invalid email format";
    if (!/^\d{14}$/.test(newUser.nationalId))
      newErrors.nationalId = "National ID must be 14 digits";
    if (newUser.dob) {
      const dobDate = new Date(newUser.dob);
      const today = new Date();
      if (dobDate > today) newErrors.dob = "Date of Birth cannot be in the future";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  //  add dialog
  const handleOpenAdd = () => {
    setNewUser({ name: "", email: "", nationalId: "", dob: "" });
    setEditMode(false);
    setErrors({});
    setOpen(true);
  };

  //  edit dialog
  const handleOpenEdit = (user) => {
    setNewUser(user);
    setEditId(user.id);
    setEditMode(true);
    setErrors({});
    setOpen(true);
  };

  // add / edit user
  const handleSaveUser = () => {
    if (!validateForm()) return;

    if (editMode) {
      dispatch(editUser({ id: editId, updatedUser: newUser }));
    } else {
      const id = Date.now();
      dispatch(addUser({ id, ...newUser }));
    }
    setOpen(false);
    setNewUser({ name: "", email: "", nationalId: "", dob: "" });
  };

  // filters logic
  const filteredUsers = users.filter(
    (u) =>
      u.id.toString().includes(filters.id) &&
      (u.name || "").toLowerCase().includes(filters.name.toLowerCase()) &&
      (u.email || "").toLowerCase().includes(filters.email.toLowerCase()) &&
      (u.nationalId || "").toLowerCase().includes(filters.nationalId.toLowerCase()) &&
      (!filters.dob || u.dob === filters.dob)
  );

  // bulk delete
  const handleSelectUser = (id) => {
    setSelectedUsers((prev) =>
      prev.includes(id) ? prev.filter((uid) => uid !== id) : [...prev, id]
    );
  };

  const handleBulkDelete = () => {
    selectedUsers.forEach((id) => dispatch(deleteUser(id)));
    setSelectedUsers([]);
  };

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: "bold", color: "#333" }}>
        👥 Users Management
      </Typography>

      <Box display="flex" gap={2} mb={3}>
        <Button
          variant="contained"
          startIcon={<PersonAddAltIcon />}
          sx={{ borderRadius: "20px", px: 3 }}
          onClick={handleOpenAdd}
        >
          Add User
        </Button>
        {selectedUsers.length > 0 && (
          <Button
            variant="contained"
            color="error"
            startIcon={<DeleteSweepIcon />}
            sx={{ borderRadius: "20px", px: 3 }}
            onClick={handleBulkDelete}
          >
            Delete Selected ({selectedUsers.length})
          </Button>
        )}
      </Box>

      {/* Dialog */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
        PaperProps={{ sx: { borderRadius: "15px", p: 1 } }}
      >
        <DialogTitle sx={{ fontWeight: "bold" }}>
          {editMode ? "✏️ Edit User" : "➕ Add New User"}
        </DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
          <TextField
            label="Name"
            value={newUser.name}
            onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
            error={!!errors.name}
            helperText={errors.name}
          />
          <TextField
            label="Email"
            value={newUser.email}
            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
            error={!!errors.email}
            helperText={errors.email}
          />
          <TextField
            label="National ID"
            value={newUser.nationalId}
            onChange={(e) => setNewUser({ ...newUser, nationalId: e.target.value })}
            error={!!errors.nationalId}
            helperText={errors.nationalId}
          />
          <TextField
            label="Date of Birth"
            type="date"
            InputLabelProps={{ shrink: true }}
            value={newUser.dob}
            onChange={(e) => setNewUser({ ...newUser, dob: e.target.value })}
            error={!!errors.dob}
            helperText={errors.dob}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" color="primary" onClick={handleSaveUser}>
            {editMode ? "Save Changes" : "Add"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Table */}
      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead>
            {/* Column headers */}
            <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
              <TableCell />
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>National ID</TableCell>
              <TableCell>Date of Birth</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>

            {/* Filters row */}
            <TableRow>
              <TableCell />
              {["id", "name", "email", "nationalId", "dob"].map((field, idx) => (
                <TableCell key={idx}>
                  <TextField
                    size="small"
                    placeholder={`Search by ${field}`}
                    type={field === "dob" ? "date" : "text"}
                    value={filters[field]}
                    onChange={(e) => setFilters({ ...filters, [field]: e.target.value })}
                    fullWidth
                  />
                </TableCell>
              ))}
              <TableCell />
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredUsers.map((user, index) => (
              <TableRow
                key={user.id}
                sx={{
                  backgroundColor: index % 2 === 0 ? "#fff" : "#f9f9f9",
                }}
              >
                <TableCell>
                  <Checkbox
                    checked={selectedUsers.includes(user.id)}
                    onChange={() => handleSelectUser(user.id)}
                  />
                </TableCell>
                <TableCell>{user.id}</TableCell>
                <TableCell>{user.name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.nationalId}</TableCell>
                <TableCell>{user.dob}</TableCell>
                <TableCell>
                  <IconButton
                    color="primary"
                    size="small"
                    onClick={() => handleOpenEdit(user)}
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton
                    color="error"
                    size="small"
                    onClick={() => dispatch(deleteUser(user.id))}
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}

            {filteredUsers.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 3 }}>
                  No users found 🚫
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

export default Users;
