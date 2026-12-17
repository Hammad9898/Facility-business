import axiosInstance from "../../services/axiosInstance";

const workflowPath = "/workflow/investment-proposals";

export const getLicenseAgreementApplications = async ({ queryKey }) => {
  const [, , { menuId, pageNo, pageSize, search }] = queryKey;

  return axiosInstance.get(`${workflowPath}/review-applications`, {
    params: {
      Menu_Id: menuId,
      stage: "License Agreement",
      pageNo: pageNo + 1,
      pageSize,
      search: search || undefined,
    },
  });
};

export const getLicenseAgreement = async ({ queryKey }) => {
  const [, { applicationId }] = queryKey;
  return axiosInstance.get(
    `${workflowPath}/${applicationId}/license-agreement`,
  );
};

export const saveLicenseAgreement = async ({ applicationId, ...payload }) =>
  axiosInstance.post(
    `${workflowPath}/${applicationId}/license-agreement`,
    payload,
  );

export const getLicenseAgreementPdfUrl = (applicationId) =>
  `${workflowPath}/${applicationId}/license-agreement/pdf`;
