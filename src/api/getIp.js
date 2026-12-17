import axios from "axios";

export const getIp = async () => {
  return await axios.get(`${import.meta.env.VITE_API_URL}Version/UserIp`);
};
