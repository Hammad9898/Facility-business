import axiosInstance from "../../services/axiosInstance";

export const getAllotmentListing = async ({ queryKey }) => {
  const [, , { menuId, pageNo, pageSize, search, phaseId, sectorId }] = queryKey;

  return axiosInstance.get("/InvestmentPromotion/Allotment", {
    params: {
      Menu_Id: menuId,
      pageNo: pageNo + 1,
      pageSize,
      search: search || undefined,
      phaseId: phaseId || undefined,
      sectorId: sectorId || undefined,
    },
  });
};

export const getEligibleApplications = async ({ queryKey }) => {
  const [, , { menuId, pageNo, pageSize, search }] = queryKey;

  return axiosInstance.get("/InvestmentPromotion/Allotment/eligible-applications", {
    params: {
      Menu_Id: menuId,
      pageNo: pageNo + 1,
      pageSize,
      search: search || undefined,
    },
  });
};

export const saveAllotment = async ({ menuId, ...payload }) => {
  return axiosInstance.post(`/InvestmentPromotion/Allotment?Menu_Id=${menuId}`, payload);
};

export const getApplicationAllotments = async ({ queryKey }) => {
  const [, { applicationId, menuId = 660 }] = queryKey;

  return axiosInstance.get(
    `/InvestmentPromotion/Allotment/application/${applicationId}`,
    {
      params: { Menu_Id: menuId },
    },
  );
};

export const getAllotmentPhaseLOV = async ({ queryKey }) => {
  const [, { search }] = queryKey;

  return axiosInstance.get("/LOVServices/GetPhase", {
    params: {
      _AvailableOnly: true,
      _srch: search || "",
    },
  });
};

export const getAllotmentSectorLOV = async ({ queryKey }) => {
  const [, { phaseId, search }] = queryKey;

  return axiosInstance.get("/LOVServices/GetSector", {
    params: {
      _PhaseId: phaseId,
      _AvailableOnly: true,
      _srch: search || "",
    },
  });
};

export const getPlotLOV = async ({ queryKey }) => {
  const [, { phaseId, sectorId, search }] = queryKey;

  return axiosInstance.get("/LOVServices/GetPlot", {
    params: {
      _SectorId: sectorId,
      _PhaseId: phaseId,
      _AvailableOnly: true,
      _srch: search || "",
    },
  });
};
