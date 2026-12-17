import { createSlice } from "@reduxjs/toolkit";
import { storeLocalAccessToken } from "../helper/authHelper";
import { getRoleFromEmail } from "../utils/getRoleFromEmail";

export const authSlice = createSlice({
  name: "authentication",
  initialState: {
    user: {},
    menus: {},
  },
  reducers: {
    setUserMenus: (state, action) => {
      state.menus = action.payload;
    },
    handleSignup: (state, action) => {
      const user = action.payload;
      const role = getRoleFromEmail(user.userEmail);

      state.user = { ...user, role };
      const token = action.payload.token;
      if (token) {
        storeLocalAccessToken(token);
      }
    },
    handleLogin: (state, action) => {
      const user = action.payload;
      const role = getRoleFromEmail(user.userEmail);

      state.user = { ...user, role };
      if (action.payload.token) {
        storeLocalAccessToken(action.payload.token);
      }
    },
    handleLogout: (state) => {
      state.user = {};
      storeLocalAccessToken(null);
      localStorage.clear();
    },
    handleUserDetails: (state, action) => {
      state.user.fullName = action?.payload?.fullName;
    },

    handleAuth: (state, action) => {
      state.user.token = action?.payload?.token;
    },
  },
});

export const {
  setUserMenus,
  handleSignup,
  handleLogin,
  handleLogout,
  handleUserDetails,
  handleAuth,
} = authSlice.actions;

export default authSlice.reducer;
