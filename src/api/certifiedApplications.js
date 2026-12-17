import axiosInstance from "../services/axiosInstance";

export const CERTIFIED_MODULES = {
  additionalDocuments: "AdditionalDocuments",
  shortComing: "ShortComing",
  generalCorrespondence: "GeneralCorrespondence",
};

const EPZA_CORRESPONDENCE_BASE =
  "/EPZA/InvestmentPromotion/Correspondence";

const basePath = (module) => `${EPZA_CORRESPONDENCE_BASE}/${module}`;

export const getCertifiedApplications = async (
  module,
  { pageNo = 1, pageSize = 10, search = "", menuId } = {},
) =>
  axiosInstance.get(`${basePath(module)}/Applications`, {
    params: {
      PageNo: pageNo,
      PageSize: pageSize,
      _Search: search,
      _MenuId: menuId,
    },
  });

export const getCertifiedApplicationLOV = async ({
  pageNo = 1,
  pageSize = 20,
  search = "",
  menuId,
} = {}) =>
  axiosInstance.get(`${EPZA_CORRESPONDENCE_BASE}/ApplicationLOV`, {
    params: {
      PageNo: pageNo,
      PageSize: pageSize,
      _Search: search,
      _MenuId: menuId,
    },
  });

export const getCertifiedDocumentTypes = async ({
  applicationTypeId,
  search = "",
  menuId,
} = {}) =>
  axiosInstance.get(`${EPZA_CORRESPONDENCE_BASE}/DocumentTypes`, {
    params: {
      ApplicationTypeId: applicationTypeId,
      _Search: search,
      _MenuId: menuId,
    },
  });

export const getCertifiedLetterPreview = async ({
  module,
  applicationHeaderId,
  menuId,
  documents = [],
  subject,
} = {}) =>
  axiosInstance.post(`${basePath(module)}/LetterPreview`, {
    applicationHeaderId,
    menuId,
    documents,
    subject,
  });

export const getCertifiedApplicationActivities = async (
  module,
  applicationHeaderId,
  { pageNo = 1, pageSize = 10, menuId } = {},
) =>
  axiosInstance.get(
    `${basePath(module)}/Applications/${applicationHeaderId}/Activities`,
    {
      params: { PageNo: pageNo, PageSize: pageSize, _MenuId: menuId },
    },
  );

export const getCertifiedActivityDetails = async (
  module,
  activityId,
  { menuId } = {},
) =>
  axiosInstance.get(`${basePath(module)}/${activityId}`, {
    params: { _MenuId: menuId },
  });

export const downloadCertifiedActivityDocument = async (
  module,
  activityId,
  documentId,
  { menuId } = {},
) =>
  axiosInstance.get(
    `${basePath(module)}/${activityId}/Documents/${documentId}`,
    {
      params: { _MenuId: menuId },
      responseType: "blob",
    },
  );

export const downloadCertifiedActivityLetter = async (
  module,
  activityId,
  { menuId } = {},
) =>
  axiosInstance.get(`${basePath(module)}/${activityId}/Letter`, {
    params: { _MenuId: menuId },
    responseType: "blob",
  });

export const createCertifiedActivity = async (module, payload) =>
  axiosInstance.post(basePath(module), payload);

export const reviewCertifiedAdditionalDocumentActivity = async (
  activityId,
  payload,
) =>
  axiosInstance.put(
    `${basePath(CERTIFIED_MODULES.additionalDocuments)}/${activityId}/Review`,
    payload,
  );

export const reviewCertifiedShortComingActivity = async (
  activityId,
  payload,
) =>
  axiosInstance.put(
    `${basePath(CERTIFIED_MODULES.shortComing)}/${activityId}/Review`,
    payload,
  );

export const reviewCertifiedGeneralCorrespondenceActivity = async (
  activityId,
  payload,
) =>
  axiosInstance.put(
    `${basePath(CERTIFIED_MODULES.generalCorrespondence)}/${activityId}/Review`,
    payload,
  );
