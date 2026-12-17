import axiosInstance from "../services/axiosInstance";

export const getUserMenus = async () => {
  return await axiosInstance.get(`/UserMenus/GetUserMenu`);
};
