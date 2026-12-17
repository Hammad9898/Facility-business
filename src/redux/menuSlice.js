import { createSlice } from "@reduxjs/toolkit";

// Initial state for the form
const initialState = {
  dashboard: [],
};

// Create a slice for the form
const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    dashboard: (state, action) => {
      state.dashboard = action.payload;
    },
  },
});

// Export actions
export const { dashboard } = dashboardSlice.actions;

// Export the reducer to be used in the store
export default dashboardSlice.reducer;
