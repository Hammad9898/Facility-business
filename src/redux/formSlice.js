import { createSlice } from "@reduxjs/toolkit";

// Initial state for the form
const initialState = {
  formData: {},
  activeStep: 0,
  formId: null,
  dashboardData: null
};

// Create a slice for the form
const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    updateFormData: (state, action) => {
      state.formData = { ...state.formData, ...action.payload };
    },
    setActiveStep: (state, action) => {
      state.activeStep = action.payload;
    },
    setFormId: (state, action) => {
      state.formId = action.payload;
    },
    setDashboardData: (state, action) => {
      state.formData.dashboardData = action.payload;
    }
  },
});

// Export actions
export const { updateFormData, setActiveStep, setFormId, setDashboardData } = formSlice.actions;

// Export the reducer to be used in the store
export default formSlice.reducer;
