import axiosInstance from "../services/axiosInstance";

const getFileBlobUrl = async (url) => {
  try {
    const response = await axiosInstance.get(url, { responseType: "blob" });
    return window.URL.createObjectURL(response.data);
  } catch (error) {
    const errorBlob = error?.response?.data;
    if (errorBlob instanceof Blob) {
      try {
        const payload = JSON.parse(await errorBlob.text());
        error.response.data = payload;
        if (payload?.message) error.message = payload.message;
      } catch {
        // Keep the original file request error when the blob is not JSON.
      }
    }
    throw error;
  }
};

export const viewAuthenticatedFile = async (url) => {
  if (!url) return;
  const previewWindow = window.open("", "_blank");

  try {
    const blobUrl = await getFileBlobUrl(url);
    if (previewWindow) {
      previewWindow.opener = null;
      previewWindow.location.href = blobUrl;
    } else {
      window.open(blobUrl, "_blank", "noopener,noreferrer");
    }
    window.setTimeout(() => window.URL.revokeObjectURL(blobUrl), 60_000);
  } catch (error) {
    previewWindow?.close();
    throw error;
  }
};

export const downloadAuthenticatedFile = async (url, fileName) => {
  if (!url) return;
  const blobUrl = await getFileBlobUrl(url);
  const link = window.document.createElement("a");
  link.href = blobUrl;
  link.download = fileName || "document";
  window.document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(blobUrl);
};
