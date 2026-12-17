import axiosInstance from "../../services/axiosInstance";


export const getInvesterDocuments = async ({ queryKey }) => {
  const [, { id, PageNo, PageSize }] = queryKey;

  return axiosInstance.get("/LOVServices/GetInvestorDocument", {
    params: {
      _id: id,
      PageNo: PageNo + 1,
      PageSize,
    },
  });
};

export const allocateInitialScrutiny = async ({
  applicationId,
  userId,
  remarks,
}) =>
  axiosInstance.post(
    `/workflow/investment-proposals/${applicationId}/allocate-initial-scrutiny`,
    {
      userId,
      remarks,
    }
  );

export const getInvestmentProposalHistory = async ({ queryKey }) => {
  const [, { applicationId }] = queryKey;

  return axiosInstance.get(
    `/workflow/investment-proposals/${applicationId}/history`
  );
};

export const getInitialScrutinyChecklist = async ({ queryKey }) => {
  const [, { applicationId }] = queryKey;

  return axiosInstance.get(
    `/workflow/investment-proposals/${applicationId}/initial-scrutiny-checklist`
  );
};

export const getInvestmentProposalNoteSheet = async ({ queryKey }) => {
  const [, { applicationId }] = queryKey;

  return axiosInstance.get("/workflow/investment-proposals/note-sheet", {
    params: { ApplicationId: applicationId },
  });
};
