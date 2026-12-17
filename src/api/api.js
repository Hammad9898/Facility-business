import axios from "axios";
import axiosInstance from "../services/axiosInstance";

export const signUp = (data) => {
  return axios.post(import.meta.env.BASEURL + "signup", { data });
};

export const login = async (payload) => {
  return await axiosInstance.post(
    "/Auth/Login",
    { data: payload },
    { withToken: false }
  );
};

export const forgetPassword = (payload) => {
  return axios.put(
    import.meta.env.VITE_API_URL + "Auth/ForgetPassword",
    null, // No request body
    {
      headers: {
        "Content-Type": "application/json",
        email: payload.email, // Custom header
      },
    }
  );
};

export const verifyOtp = async (payload) => {
  return await axios.post("/Auth/OTPVerification", payload);
};

export const logoutApi = async () => {
  return await axiosInstance.get("/Auth/LogoutUser");
};
