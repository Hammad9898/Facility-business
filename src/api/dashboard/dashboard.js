import axiosInstance from "../../services/axiosInstance";

export const getDashboardMenus = ({ subcategory, moduleId } = {}) =>
  axiosInstance.get("/InvestmentPromotion/Dashboard/menus", {
    params: {
      subcategory,
      ...(moduleId !== undefined && moduleId !== null ? { moduleId } : {}),
    },
  });

export const getDashboardZones = () =>
  axiosInstance.get("/InvestmentPromotion/Dashboard/zones");

export const getDashboardApplicationTypes = ({ search } = {}) =>
  axiosInstance.get("/InvestmentPromotion/Dashboard/application-types", {
    params: search ? { search } : undefined,
  });

export const saveDashboardLayout = ({ subcategory, moduleId, widgets }) =>
  axiosInstance.put("/InvestmentPromotion/Dashboard/layout", {
    subcategory,
    ...(moduleId !== undefined && moduleId !== null ? { moduleId } : {}),
    widgets,
  });

export const resetDashboardLayout = ({ subcategory, moduleId }) =>
  axiosInstance.delete("/InvestmentPromotion/Dashboard/layout", {
    params: {
      subcategory,
      ...(moduleId !== undefined && moduleId !== null ? { moduleId } : {}),
    },
  });

// Kept for existing non-dashboard screens that still use the legacy endpoint.
export const getApplications = async ({ queryKey }) => {
  const { menuId, pageNo, pageSize, search } = queryKey[2] || queryKey[1];

  return axiosInstance.get("/BasicInfo", {
    params: {
      _MenuId: menuId,
      PageNo: pageNo + 1,
      PageSize: pageSize,
      _Search: search,
    },
  });
};

export const getApplicationInfoApplications = async ({ queryKey }) => {
  const [, , { menuId, pageNo, pageSize, search }] = queryKey;

  return axiosInstance.get(
    "workflow/investment-proposals/application-info",
    {
      params: {
        Menu_Id: menuId,
        pageNo: pageNo + 1,
        pageSize,
        search: search || undefined,
      },
    }
  );
};

export const getInitialScrutinyApplications = async ({ queryKey }) => {
  const [, , { menuId, pageNo, pageSize, search }] = queryKey;

  return axiosInstance.get(
    "workflow/investment-proposals/initial-scrutiny-applications",
    {
      params: {
        Menu_Id: menuId,
        pageNo: pageNo + 1,
        pageSize,
        search: search || undefined,
      },
    }
  );
};

const getReviewStageApplications = (endpoint) => async ({ queryKey }) => {
  const [, , { menuId, pageNo, pageSize, search, stage }] = queryKey;

  return axiosInstance.get(
    `workflow/investment-proposals/${endpoint}`,
    {
      params: {
        Menu_Id: menuId,
        pageNo: pageNo + 1,
        pageSize,
        search: search || undefined,
        stage: stage || undefined,
      },
    },
  );
};

export const getApprovalDetailedReviewApplications =
  getReviewStageApplications("approval-detailed-review-applications");
export const getReviewApplications =
  getReviewStageApplications("review-applications");
export const getManagerReviewApplications =
  getReviewStageApplications("manager-review-applications");
export const getGmApprovalApplications =
  getReviewStageApplications("gm-approval-applications");
export const getDirectorReviewApplications =
  getReviewStageApplications("director-review-applications");
export const getChairmanFinalApprovalApplications =
  getReviewStageApplications("chairman-final-approval-applications");



export const getInitialScrutiny = async ({ queryKey }) => {
  const [, { menuId, pageNo, pageSize, search }] = queryKey;
  return await axiosInstance.get(
    `/workflow/investment-proposals/dashboard?Menu_Id=${menuId}&PageNo=${pageNo + 1}&PageSize=${pageSize}&_Search=${search}`
  );
};

