const CERTIFIED_MENU_GROUPS = ["sidebar menus", "sidebar_menus"];

const normalize = (value = "") =>
  String(value).trim().replace(/[\s_-]+/g, " ").toLowerCase();

const exactMenuMatcher = (
  stageCode,
  aliasFallback,
  { requireCertifiedMenuGroup = false } = {},
) => (menu) => {
  const normalizedGroup = normalize(menu?.processType);
  if (
    requireCertifiedMenuGroup &&
    !CERTIFIED_MENU_GROUPS.some((group) => normalize(group) === normalizedGroup)
  ) {
    return false;
  }
  const normalizedStage = String(menu?.stageCode || "").trim().toLowerCase();
  if (normalizedStage === stageCode.toLowerCase()) return true;
  const normalizedLabel = String(menu?.label || "").trim().toLowerCase();
  return normalizedLabel === aliasFallback.toLowerCase();
};

export const isCertifiedAdditionalDocMenu = exactMenuMatcher(
  "call_for_additional_document",
  "Call for Additional Document",
  { requireCertifiedMenuGroup: true },
);
export const isCertifiedShortComingMenu = exactMenuMatcher(
  "short_coming_correspondence",
  "Short Coming Correspondence",
  { requireCertifiedMenuGroup: true },
);
export const isCertifiedGeneralCorrespondenceMenu = exactMenuMatcher(
  "general_correspondence",
  "General Correspondence",
  { requireCertifiedMenuGroup: true },
);

export const formatDate = (value) => {
  if (!value) return "--";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString(undefined, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const formatDateTime = (value) => {
  if (!value) return "--";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleString(undefined, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const htmlToPlainText = (value) => {
  if (!value) return "";
  const html = String(value);
  if (typeof window !== "undefined" && window.DOMParser) {
    const document = new window.DOMParser().parseFromString(html, "text/html");
    return (document.body.textContent || "").replace(/\u00a0/g, " ").trim();
  }
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
};

export const hasMeaningfulHtml = (value = "") =>
  Boolean(
    String(value)
      .replace(/<[^>]*>/g, "")
      .replace(/&nbsp;/gi, " ")
      .trim(),
  );

export const formatFileSize = (value) => {
  const bytes = Number(value);
  if (!Number.isFinite(bytes) || bytes < 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export const humanizeStatus = (value) =>
  String(value || "")
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .trim();

export const statusChipColors = (status = "") => {
  const normalized = String(status).toLowerCase();
  if (["closed", "completed", "approved"].includes(normalized)) {
    return { bgcolor: "#ECFDF3", color: "#067647" };
  }
  if (
    ["correctionrequested", "returned"].includes(normalized) ||
    normalized.includes("correction") ||
    normalized.includes("returned")
  ) {
    return { bgcolor: "#FEF3F2", color: "#B42318" };
  }
  return { bgcolor: "#EBF5FF", color: "#1570EF" };
};

export const getListPayload = (response) =>
  response?.data?.data ?? response?.data ?? {};

export const getRowsFromListPayload = (payload) => {
  if (Array.isArray(payload)) return payload;
  return (
    payload?.items ??
    payload?.records ??
    payload?.applications ??
    payload?.activities ??
    payload?.data ??
    []
  );
};

export const getTotalFromResponse = (response, rows = []) => {
  const payload = getListPayload(response);
  return Number(
    payload?.TotalCount ??
      payload?.totalCount ??
      payload?.totalRecords ??
      response?.data?.TotalCount ??
      response?.data?.totalCount ??
      response?.data?.totalRecords ??
      rows.length,
  );
};

export const getApiErrorMessage = (error, fallback) =>
  error?.response?.data?.message || error?.message || fallback;
