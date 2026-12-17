import axiosInstance from "../../services/axiosInstance";

export const getApplicationReview = async ({ queryKey }) => {
  const [, { applicationId }] = queryKey;
  return await axiosInstance.get(
    `/workflow/investment-proposals/${applicationId}`
  );
};

export const getInitialScrutinyChecklist = async ({ queryKey }) => {
  const [, { applicationId }] = queryKey;
  return await axiosInstance.get(
    `/workflow/investment-proposals/${applicationId}/initial-scrutiny-checklist`
  );
};

export const getInvestmentProposalDocuments = async ({ queryKey }) => {
  const [
    ,
    { applicationId, pageNo, pageSize, search, sortBy, sortDirection },
  ] = queryKey;

  return await axiosInstance.get(
    `/workflow/investment-proposals/${applicationId}/documents`,
    {
      params: {
        pageNo: pageNo + 1,
        pageSize,
        search: search || undefined,
        sortBy: sortBy || undefined,
        sortDirection: sortDirection || undefined,
        documentScope: "postSubmission",
      },
    }
  );
};

export const getInvestmentProposalShortcomingHistory = async ({ queryKey }) => {
  const [, { applicationId, pageNo, pageSize }] = queryKey;
  return await axiosInstance.get(
    `/workflow/investment-proposals/${applicationId}/shortcoming-history`,
    {
      params: {
        pageNo: pageNo + 1,
        pageSize,
      },
    }
  );
};

export const submitInitialScrutiny = async ({ applicationId, ...payload }) => {
  return await axiosInstance.post(
    `/workflow/investment-proposals/${applicationId}/initial-scrutiny`,
    payload,
  );
};

export const getWorkflowHistory = async ({ queryKey }) => {
  const [, { applicationId }] = queryKey;
  return await axiosInstance.get(
    `/workflow/investment-proposals/${applicationId}/history`
  );
};

export const getInvestmentProposalActionStatuses = async () =>
  axiosInstance.get("/workflow/investment-proposals/action-statuses");

export const getInvestmentProposalNextStepOfficers = async ({ queryKey }) => {
  const [, { applicationId }] = queryKey;
  return axiosInstance.get(
    `/workflow/investment-proposals/${applicationId}/next-step-officers`,
  );
};

export const getInvestmentProposalPreviousStepOfficers = async ({ queryKey }) => {
  const [, { applicationId }] = queryKey;
  return axiosInstance.get(
    `/workflow/investment-proposals/${applicationId}/previous-step-officers`,
  );
};

export const getProvisionalApprovalLetter = async ({ queryKey }) => {
  const [, { applicationId }] = queryKey;
  return axiosInstance.get(
    `/workflow/investment-proposals/${applicationId}/provisional-approval-letter`,
  );
};

export const getProvisionalApprovalLetterPdfUrl = (applicationId) =>
  `/workflow/investment-proposals/${applicationId}/provisional-approval-letter/pdf`;

export const saveProvisionalApprovalLetter = async ({ applicationId, ...payload }) =>
  axiosInstance.put(
    `/workflow/investment-proposals/${applicationId}/provisional-approval-letter`,
    payload,
  );

export const previewProvisionalApprovalLetter = async ({
  applicationId,
  ...payload
}) =>
  axiosInstance.post(
    `/workflow/investment-proposals/${applicationId}/provisional-approval-letter/preview`,
    payload,
  );

export const getProvisionalApprovalLetterRevisions = async ({ queryKey }) => {
  const [, { applicationId }] = queryKey;
  return axiosInstance.get(
    `/workflow/investment-proposals/${applicationId}/provisional-approval-letter/revisions`,
  );
};

export const forwardProvisionalApproval = async ({ applicationId, ...payload }) =>
  axiosInstance.post(
    `/workflow/investment-proposals/${applicationId}/provisional-approval/forward`,
    payload,
  );

export const submitInvestmentProposalAction = async ({
  applicationId,
  ...payload
}) =>
  axiosInstance.post(
    `/workflow/investment-proposals/${applicationId}/action`,
    payload,
  );
