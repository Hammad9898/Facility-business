import axiosInstance from "../../services/axiosInstance";

const workflowPath = "/workflow/investment-proposals";

const getListRows = (response) => {
  const payload = response?.data?.data;
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.items)) return payload.items;
  return [];
};

const getListTotal = (response, rows) =>
  response?.data?.totalCount ??
  response?.data?.data?.totalRecords ??
  response?.data?.data?.totalCount ??
  rows.length;

const getFinalLetterQueue = (endpoint, params) =>
  axiosInstance.get(`${workflowPath}/${endpoint}`, { params });

export const getFinalApprovalLetterApplications = async ({ queryKey }) => {
  const [, , { menuId, pageNo, pageSize, search, queue }] = queryKey;
  const params = {
    Menu_Id: menuId,
    pageNo: pageNo + 1,
    pageSize,
    search: search || undefined,
  };

  if (queue === "Preparation") {
    return getFinalLetterQueue("final-letter-preparation-applications", params);
  }
  if (queue === "Review") {
    return getFinalLetterQueue("final-letter-review-applications", params);
  }

  const allQueueParams = {
    ...params,
    pageNo: 1,
    pageSize: 100,
  };
  const results = await Promise.allSettled([
    getFinalLetterQueue("final-letter-preparation-applications", allQueueParams),
    getFinalLetterQueue("final-letter-review-applications", allQueueParams),
  ]);
  const successfulResponses = results
    .filter((result) => result.status === "fulfilled")
    .map((result) => result.value);

  if (successfulResponses.length === 0) {
    throw results[0]?.reason || new Error("Unable to load final approval letters.");
  }

  const uniqueRows = new Map();
  let totalRecords = 0;
  successfulResponses.forEach((response) => {
    const rows = getListRows(response);
    totalRecords += getListTotal(response, rows);
    rows.forEach((row) => {
      const key =
        row.documentWorkflowDetailId ??
        row.workflowTaskId ??
        row.applicationId ??
        row.applicationNumber;
      uniqueRows.set(String(key), row);
    });
  });

  const combinedRows = Array.from(uniqueRows.values()).sort((first, second) => {
    const firstDate = new Date(
      first.assignedOn || first.submittedOn || first.createdAt || 0,
    ).getTime();
    const secondDate = new Date(
      second.assignedOn || second.submittedOn || second.createdAt || 0,
    ).getTime();
    return secondDate - firstDate;
  });
  const start = pageNo * pageSize;
  const pagedRows = combinedRows.slice(start, start + pageSize);

  return {
    data: {
      statusCode: "200",
      message: "Final approval letter applications fetched successfully.",
      error: null,
      data: {
        currentPage: pageNo + 1,
        pageSize,
        totalRecords,
        totalPages: Math.ceil(totalRecords / pageSize),
        data: pagedRows,
      },
      totalCount: totalRecords,
    },
  };
};

export const getFinalApprovalLetter = async ({ queryKey }) => {
  const [, { applicationId }] = queryKey;
  return axiosInstance.get(
    `${workflowPath}/${applicationId}/final-approval-letter`,
  );
};

export const previewFinalApprovalLetter = async ({
  applicationId,
  letterBody,
}) =>
  axiosInstance.post(
    `${workflowPath}/${applicationId}/final-approval-letter/preview`,
    letterBody ? { letterBody } : {},
  );

export const saveFinalApprovalLetter = async ({ applicationId, letterBody }) =>
  axiosInstance.put(
    `${workflowPath}/${applicationId}/final-approval-letter`,
    { letterBody },
  );

export const forwardFinalApprovalLetter = async ({
  applicationId,
  ...payload
}) =>
  axiosInstance.post(
    `${workflowPath}/${applicationId}/final-approval/forward`,
    payload,
  );

export const getFinalApprovalLetterRevisions = async ({ queryKey }) => {
  const [, { applicationId }] = queryKey;
  return axiosInstance.get(
    `${workflowPath}/${applicationId}/final-approval-letter/revisions`,
  );
};

export const getFinalApprovalLetterPdfUrl = (applicationId) =>
  `${workflowPath}/${applicationId}/final-approval-letter/pdf`;
