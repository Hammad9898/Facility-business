import fromSlice from "./formSlice";
import authReducer from "./authSlice";
import dashboardReducer from "./menuSlice";

import { combineReducers } from "@reduxjs/toolkit";

const rootReducer = combineReducers({
  form: fromSlice,
  auth: authReducer,
  dashboard: dashboardReducer,
});

export default rootReducer;
