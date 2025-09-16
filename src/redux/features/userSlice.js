import { createSlice } from "@reduxjs/toolkit";

const savedUsers = JSON.parse(localStorage.getItem("users")) || [
  { id: 1, name: "Mariam", email: "mariam@example.com" },
];

const usersSlice = createSlice({
  name: "users",
  initialState: {
    items: savedUsers,
  },
  reducers: {
    addUser: (state, action) => {
      state.items.push(action.payload);
      localStorage.setItem("users", JSON.stringify(state.items));
    },
    deleteUser: (state, action) => {
      state.items = state.items.filter((u) => u.id !== action.payload);
      localStorage.setItem("users", JSON.stringify(state.items));
    },
  },
});

export const { addUser, deleteUser } = usersSlice.actions;
export default usersSlice.reducer;
