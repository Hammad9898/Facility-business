import axios from "axios";
import axiosInstance from "../services/axiosInstance";

export const getApplication = async () => {
  return await axiosInstance.get(
    `/Dashboard/GetDashboardData`);
};
