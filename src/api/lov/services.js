import axios from "axios";
import axiosInstance from "../../services/axiosInstance";

export const getTypeOfActivityLOV = async ({ queryKey }) => {
  const [, { search }] = queryKey;
  return await axios.get(
    `${import.meta.env.VITE_API_URL}LOVServices/TypeOfActivity?_srch=${search}`
  );
};
export const getZoneLOV = async ({ queryKey }) => {
  const [, { search }] = queryKey;
  return await axios.get(
    `${import.meta.env.VITE_API_URL}LOVServices/GetZone?_srch=${search}`
  );
};
export const getPhaseLOV = async ({ queryKey }) => {
  const [, { search }] = queryKey;
  return await axiosInstance.get(
    `${import.meta.env.VITE_API_URL}LOVServices/GetPhase?_srch=${search}`
  );
};
export const getSectorLOV = async ({ queryKey }) => {
  const [, { search }] = queryKey;
  return await axiosInstance.get(
    `${import.meta.env.VITE_API_URL}LOVServices/GetSector?_srch=${search}`
  );
};
export const getCountryOV = async ({ queryKey }) => {
  const [, { search }] = queryKey;
  return await axiosInstance.get(`/LOVServices/Country?_srch=${search}`);
};
export const getProvinceByStateIdOV = async ({ queryKey }) => {
  const [, { id }] = queryKey;
  return await axiosInstance.get(`/LOVServices/ProvinceByStateId?_Id=${id}`);
};
export const getCityOV = async ({ queryKey }) => {
  const [, { id, search }] = queryKey;
  return await axiosInstance.get(`/LOVServices/CityByCountryId?_Id=${id}&_srch=${search}`);
};
export const getNationalityOV = async ({ queryKey }) => {
  const [, { search }] = queryKey;
  return await axiosInstance.get(`/LOVServices/Nationality?_srch=${search}`);
};

export const getNextStepOfficers = async ({ queryKey }) => {
  const [, { proposalId }] = queryKey;

  return axiosInstance.get(
    `/workflow/investment-proposals/${proposalId}/next-step-officers`
  );
};
export const getSourceOfFinancingOV = async ({ queryKey }) => {
  const [, { search }] = queryKey;
  return await axiosInstance.get(`/LOVServices/SourceOfFinancing?_srch=${search}`);
};
export const getLOVUOM = async ({ queryKey }) => {
  const [, { search }] = queryKey;
  return await axiosInstance.get(`/LOVServices/UOM?_srch=${search}`);
};
export const getLOVHsCode = async ({ queryKey }) => {
  const [, { search }] = queryKey;
  return await axiosInstance.get(`/LOVServices/GetHsCodes?_srch=${search}`);
};
export const getGuestDraft = async () => {
  return await axiosInstance.get(`/LOVServices/GuestDraft`);
};
export const getIORDetails = async (userId) => {
  console.log(userId, "userIduserId");
  return await axiosInstance.get(`/LOVServices/IORDetail`,{

    headers: {
      Id: userId, // Replace `'ior-id'` with the actual header key required by the backend
    },

  });
};
