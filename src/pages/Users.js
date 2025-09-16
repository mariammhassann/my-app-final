import React, { useState } from "react";
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Box, Button, TextField, Typography
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { addUser, deleteUser } from "../redux/features/userSlice";

function Users() {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.users.items);

  const [newUser, setNewUser] = useState({ name: "", email: "" });
  const [filters, setFilters] = useState({ id: "", name: "", email: "" });

  const handleAddUser = () => {
    if (!newUser.name || !newUser.email) return;
    const id = Date.now(); // Simple unique ID
    dispatch(addUser({ id, ...newUser }));
    setNewUser({ name: "", email: "" });
  };

  const filteredUsers = users.filter((u) =>
    u.id.toString().includes(filters.id) &&
    u.name.toLowerCase().includes(filters.name.toLowerCase()) &&
    u.email.toLowerCase().includes(filters.email.toLowerCase())
  );

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: "bold", color: "#000000ff" }}>
        Users Management
      </Typography>

      <Paper sx={{ p: 2, mb: 3, display: "flex", gap: 2, alignItems: "center" }} elevation={3}>
        <TextField
          label="Name"
          variant="outlined"
          size="small"
          value={newUser.name}
          onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
          sx={{ flex: 1 }}
        />
        <TextField
          label="Email"
          variant="outlined"
          size="small"
          value={newUser.email}
          onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
          sx={{ flex: 1 }}
        />
        <Button variant="contained" color="primary" onClick={handleAddUser} sx={{ px: 3 }}>
          Add User
        </Button>
      </Paper>

      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
              <TableCell sx={{ fontWeight: "bold" }}>ID</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Name</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Email</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Action</TableCell>
            </TableRow>

            <TableRow>
              <TableCell>
                <TextField
                  size="small"
                  placeholder="Filter by ID"
                  value={filters.id}
                  onChange={(e) => setFilters({ ...filters, id: e.target.value })}
                  fullWidth
                />
              </TableCell>
              <TableCell>
                <TextField
                  size="small"
                  placeholder="Filter by Name"
                  value={filters.name}
                  onChange={(e) => setFilters({ ...filters, name: e.target.value })}
                  fullWidth
                />
              </TableCell>
              <TableCell>
                <TextField
                  size="small"
                  placeholder="Filter by Email"
                  value={filters.email}
                  onChange={(e) => setFilters({ ...filters, email: e.target.value })}
                  fullWidth
                />
              </TableCell>
              <TableCell />
            </TableRow>
          </TableHead>

      <TableBody>
  {filteredUsers.map((user, index) => (
    <TableRow
      key={user.id}
      hover
      sx={{
        backgroundColor: index % 2 === 0 ? "#ffffff" : "#f0f0f0", 
        "&:hover": { backgroundColor: "#e0e0e0" },
      }}
    >
      <TableCell>{user.id}</TableCell>
      <TableCell>{user.name}</TableCell>
      <TableCell>{user.email}</TableCell>
      <TableCell>
        <Button
          variant="outlined"
          color="error"
          size="small"
          onClick={() => dispatch(deleteUser(user.id))}
        >
          Delete
        </Button>
      </TableCell>
    </TableRow>
  ))}

  {filteredUsers.length === 0 && (
    <TableRow>
      <TableCell colSpan={4} align="center" sx={{ py: 3 }}>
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
