import axiosInstance from "../services/axiosInstance";

export const submitFormStep = async ({ endpoint, data }) => {
  return await axiosInstance.post(endpoint, data);
};
export const updateFormStep = ({ endpoint, data }) => {
  return axiosInstance.put(endpoint, { data: data });
};

export const GetBasicForm = async ({ queryKey }) => {
  const [, { Id }] = queryKey;
  return await axiosInstance.get("/BasicInfo/GetBasicInfo", {
    headers: {
      Id: Id,
    },
  });
};

export const GetTypeOfActivityForm = async ({ queryKey }) => {
  const [, { Id } ] = queryKey;
  return await axiosInstance.get(
    "/TypeOfActivityMaster/GetTypeOfActivityMaster",
    {
      headers: {
        Id: Id,
      },
    }
  );
};

export const GetFinancialDetailForm = async ({ queryKey }) => {
  const [, { Id }] = queryKey;
  return await axiosInstance.get("/FinancialDetail/GetFinancialDetail", {
    headers: {
      Id: Id,
    },
  });
};

export const GetEmploymentForm = async ({ queryKey }) => {
  const [, { Id }] = queryKey;
  return await axiosInstance.get("/Employment/GetEmployment", {
    headers: {
      Id: Id,
    },
  });
};

export const GetComplianceForm =async ({ queryKey }) => {
  const [, { Id }] = queryKey;
  return await axiosInstance.get("/ComplianceDetails/GetComplianceDetails", {
    headers: {
      Id: Id,
    },
  });
};

export const GetUtilityRequirementsForm = async ({ queryKey }) => {
  const [, { Id }] = queryKey;
  return await axiosInstance.get("/UtilityRequirement/GetUtilityRequirement", {
    headers: {
      Id: Id,
    },
  });
};

export const GetExportCommitmentForm = async ({ queryKey }) => {
  const [, { Id }] = queryKey;
  return await axiosInstance.get("/ExportCommitment/GetExportCommitment", {
    headers: {
      Id: Id,
    },
  });
};

export const GetProjectTimeLineForm = async ({ queryKey }) => {
  const [, { Id }] = queryKey;
  return await axiosInstance.get("/ProjectTimeline/GetProjectTimeline", {
    headers: {
      Id: Id,
    },
  });
};
export const GetSubContractForm = async ({ queryKey }) => {
  const [, { Id }] = queryKey;
  return await axiosInstance.get("/SubContracting/GetSubContracting", {
    headers: {
      Id: Id,
    },
  });
};

export const GetALLNotifications = async () => {
  return await axiosInstance.get("/GuestUser/GetNotifications");
};

export const postMarkAsRead = async (id) => {
  return await axiosInstance.post(`/GuestUser/MarkAsRead?id=${id}`);
};

export const postMarkAsReadALL = async () => {
  return await axiosInstance.post(`/GuestUser/MarkAllRead`);
};

export const GetguestALLPrint = async () => {
  return await axiosInstance.get(`/GuestReport/GetAllGuestReports`, {});
};
