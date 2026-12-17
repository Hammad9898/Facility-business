import axios from "axios";
import { getLocalAccessToken } from "../helper/authHelper";

const axiosInstance = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL || "https://staging.api.majikgift.com/api/v1/",
  headers: {
    "Content-Type": "application/json"
  //   Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJPcmdhbml6YXRpb0lkIjoiMDEiLCJPcmdhbml6YXRpb25OYW1lIjoiRXhwb3J0IFByb2Nlc3NpbmcgWm9uZXMgQXV0aG9yaXR5IiwiQnJhbmNoSWQiOiIwMSAiLCJCcmFuY2hOYW1lIjoiS2FyYWNoaSBFeHBvcnQgUHJvY2Vzc2luZyBab25lcyBBdXRob3JpdHkiLCJVc2VySWQiOiIyNiIsIlVzZXJOYW1lIjoiR2VuZXJhbCBNYW5hZ2VyIiwiRW1haWwiOiJnbUBlcHphLmdvdi5wayIsIkVtcGxveWVlSWQiOiIiLCJZZWFySWQiOiIwMSIsIkZpbmFuY2lhbFllYXIiOiIyMDI0LTA3LTAxVDAwOjAwOjAwLzIwMjYtMDYtMzBUMDA6MDA6MDAiLCJLZXkiOiI1NC1GMS1FMi0zRC1FQS00QS00MC0yQS1GOS1DRC00NC0zMC1GQS05RC1BQi02NC1FNSIsIk9yZ2FuaXphdGlvblVybCI6Imh0dHA6Ly8xOTIuMTY4LjIwMC41Mjo5MC8vVXNlckxvZ28vMjYucG5nIiwiZXhwIjoxNzUzMTg5NjgwLCJpc3MiOiJodHRwczovL21tY2dibC5jb20iLCJhdWQiOiI1NC1GMS1FMi0zRC1FQS00QS00MC0yQS1GOS1DRC00NC0zMC1GQS05RC1BQi02NC1FNSJ9.hmFcQw1SkYULnwVzqJ-Ly4Ky4xJu_kG2627Iuyu8K3c`,
  //
  },
});
axiosInstance.interceptors.request.use(
  (config) => {
    if (config.withToken !== false) {
      const token = getLocalAccessToken();
      if (token) {
         config.headers.Authorization = `Bearer ${token}`;
      //   config.headers.Authorization = `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJPcmdhbml6YXRpb0lkIjoiMDEiLCJPcmdhbml6YXRpb25OYW1lIjoiRXhwb3J0IFByb2Nlc3NpbmcgWm9uZXMgQXV0aG9yaXR5IiwiQnJhbmNoSWQiOiIwMSAiLCJCcmFuY2hOYW1lIjoiS2FyYWNoaSBFeHBvcnQgUHJvY2Vzc2luZyBab25lcyBBdXRob3JpdHkiLCJVc2VySWQiOiIyNiIsIlVzZXJOYW1lIjoiR2VuZXJhbCBNYW5hZ2VyIiwiRW1haWwiOiJnbUBlcHphLmdvdi5wayIsIkVtcGxveWVlSWQiOiIiLCJZZWFySWQiOiIwMSIsIkZpbmFuY2lhbFllYXIiOiIyMDI0LTA3LTAxVDAwOjAwOjAwLzIwMjYtMDYtMzBUMDA6MDA6MDAiLCJLZXkiOiI1NC1GMS1FMi0zRC1FQS00QS00MC0yQS1GOS1DRC00NC0zMC1GQS05RC1BQi02NC1FNSIsIk9yZ2FuaXphdGlvblVybCI6Imh0dHA6Ly8xOTIuMTY4LjIwMC41Mjo5MC8vVXNlckxvZ28vMjYucG5nIiwiZXhwIjoxNzUzMTg5NjgwLCJpc3MiOiJodHRwczovL21tY2dibC5jb20iLCJhdWQiOiI1NC1GMS1FMi0zRC1FQS00QS00MC0yQS1GOS1DRC00NC0zMC1GQS05RC1BQi02NC1FNSJ9.hmFcQw1SkYULnwVzqJ-Ly4Ky4xJu_kG2627Iuyu8K3c`;
      //
      }
    }
    if (config.baseURL?.includes("ngrok")) {
      config.headers["ngrok-skip-browser-warning"] = true;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;

    if (status === 401) {
      localStorage.clear();
      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
