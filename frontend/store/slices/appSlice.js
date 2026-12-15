import { createSlice } from "@reduxjs/toolkit";

const appSlice = createSlice({
  name: "app",
  initialState: {
    title: "Student Management System",
  },
  reducers: {},
});

export default appSlice.reducer;
