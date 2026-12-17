import axiosInstance from "../../services/axiosInstance";

export const getInitialScrutinyLetterTemplate = (
  applicationId,
  checklistItems,
) =>
  axiosInstance.post(
    `/workflow/investment-proposals/${applicationId}/shortcoming-letter/preview`,
    {
      type: "INITIAL_SCRUTINY",
      checklistItems,
    },
  );

const getApiHost = () =>
  String(axiosInstance.defaults.baseURL || "").replace(/\/api\/v1\/?$/i, "");

export const absolutizeLetterHtmlUrls = (html = "") =>
  String(html).replace(
    /(\s(?:src|href)=["'])(\/(?!\/)[^"']*)(["'])/gi,
    (_match, prefix, path, suffix) =>
      `${prefix}${getApiHost()}${path}${suffix}`,
  );

export const toAbsoluteLetterAssetUrl = (url) =>
  url && String(url).startsWith("/") ? `${getApiHost()}${url}` : url;
