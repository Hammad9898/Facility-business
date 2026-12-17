import PropTypes from "prop-types";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Typography,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import {
  Download as DownloadIcon,
  Description as FileTextIcon,
  Close as CloseIcon,
} from "@mui/icons-material";
import {
  downloadCertifiedActivityDocument,
  downloadCertifiedActivityLetter,
  getCertifiedActivityDetails,
} from "../../../api/certifiedApplications";
import {
  formatDateTime,
  formatFileSize,
  getApiErrorMessage,
  getListPayload,
  htmlToPlainText,
  humanizeStatus,
  statusChipColors,
} from "./certifiedApplicationsUtils";

const getActivityHistory = (activity) =>
  Array.isArray(activity?.history)
    ? activity.history
    : Array.isArray(activity?.activityHistory)
      ? activity.activityHistory
      : [];

const getActivityDocuments = (activity) => {
  const collections = [
    activity?.documents,
    activity?.requestDocuments,
    activity?.requestedDocuments,
    activity?.responseDocuments,
    activity?.evidence,
  ].filter(Array.isArray);
  const directDocuments = collections.flat();
  const historyDocuments = getActivityHistory(activity).flatMap((entry) =>
    (Array.isArray(entry?.documents) ? entry.documents : []).map((document) => ({
      ...document,
      historyAction: entry.action || entry.decision || entry.status,
      historyId: entry.id,
    })),
  );
  const downloadableDocuments = [...directDocuments, ...historyDocuments].filter(
    (document) =>
      document?.fileName ||
      document?.originalFileName ||
      document?.filePath ||
      document?.documentId ||
      document?.responseDocumentId ||
      document?.contentType ||
      document?.fileSize,
  );

  return downloadableDocuments.filter((document, index, documents) => {
    const identity =
      document.documentId ??
      document.responseDocumentId ??
      document.filePath ??
      document.id;

    return (
      identity == null ||
      documents.findIndex((candidate) => {
        const candidateIdentity =
          candidate.documentId ??
          candidate.responseDocumentId ??
          candidate.filePath ??
          candidate.id;
        return candidateIdentity === identity;
      }) === index
    );
  });
};

export default function CertifiedActivityDialog({
  open,
  onClose,
  module,
  activityId,
  menuId,
  title,
  letterTitle = "Official Letter",
  showOfficialLetter = false,
  renderFields,
  renderActions,
}) {
  const {
    data: activityResponse,
    isFetching,
    error,
    refetch,
  } = useQuery({
    queryKey: ["certified-activity-details", module, activityId, menuId],
    queryFn: () => getCertifiedActivityDetails(module, activityId, { menuId }),
    enabled: open && Boolean(activityId),
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  const payload = getListPayload(activityResponse);
  const activity = payload?.activity
    ? { ...payload, ...payload.activity }
    : payload;
  const history = getActivityHistory(activity);
  const documents = getActivityDocuments(activity);
  const activityLetter = activity?.letter;

  const handleDownload = async (document) => {
    const documentId =
      document.documentId ?? document.id ?? document.responseDocumentId;
    if (!documentId) return;
    try {
      const response = await downloadCertifiedActivityDocument(
        module,
        activityId,
        documentId,
        { menuId },
      );
      const blobUrl = window.URL.createObjectURL(response.data);
      const link = window.document.createElement("a");
      link.href = blobUrl;
      link.download =
        document.fileName || document.originalFileName || "document";
      window.document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(blobUrl);
    } catch (downloadError) {
      console.error(downloadError);
    }
  };

  const handleLetterDownload = async () => {
    try {
      const response = await downloadCertifiedActivityLetter(module, activityId, {
        menuId,
      });
      const blobUrl = window.URL.createObjectURL(response.data);
      const link = window.document.createElement("a");
      link.href = blobUrl;
      link.download = `${String(letterTitle)
        .toLowerCase()
        .replace(/\s+/g, "-")}.pdf`;
      window.document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(blobUrl);
    } catch (downloadError) {
      console.error(downloadError);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontWeight: 700,
        }}
      >
        {title || "Activity Details"}
        <IconButton size="small" onClick={onClose}>
          <CloseIcon sx={{ fontSize: 18 }} />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        {isFetching ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 5 }}>
            <CircularProgress size={28} sx={{ color: "#1570EF" }} />
          </Box>
        ) : error ? (
          <Alert severity="error">
            {getApiErrorMessage(error, "Unable to load activity details.")}
          </Alert>
        ) : (
          <Box sx={{ display: "grid", gap: 2.5 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 1,
              }}
            >
              <Typography sx={{ color: "#667085" }}>
                {activity?.applicationNo && (
                  <>
                    Application: <strong>{activity.applicationNo}</strong>
                    <Box component="span" sx={{ mx: 1, color: "#D0D5DD" }}>
                      |
                    </Box>
                  </>
                )}
                Activity ID: <strong>{activity?.id ?? activityId}</strong>
              </Typography>
              {activity?.status && (
                <Chip
                  label={humanizeStatus(activity.status)}
                  size="small"
                  sx={{ fontWeight: 700, ...statusChipColors(activity.status) }}
                />
              )}
            </Box>

            {renderFields ? renderFields(activity) : null}

            {showOfficialLetter && activityLetter && (
              <Box
                sx={{
                  border: "1px solid #D1E9FF",
                  borderRadius: "10px",
                  bgcolor: "#F5FAFF",
                  p: 2,
                }}
              >
                <Typography sx={{ fontWeight: 700, color: "#101828" }}>
                  {letterTitle}
                </Typography>
                <Typography variant="caption" sx={{ color: "#667085" }}>
                  Official letter issued with this activity.
                </Typography>
                <Box
                  sx={{
                    mt: 1.5,
                    p: 2,
                    maxHeight: 420,
                    overflow: "auto",
                    border: "1px solid #EAECF0",
                    bgcolor: "#fff",
                  }}
                  dangerouslySetInnerHTML={{
                    __html:
                      activityLetter.renderedHtml ||
                      activityLetter.html ||
                      activityLetter.body ||
                      activity?.letterBody ||
                      "",
                  }}
                />
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<DownloadIcon sx={{ fontSize: 14 }} />}
                  onClick={handleLetterDownload}
                  sx={{ mt: 1.5 }}
                >
                  Download Letter PDF
                </Button>
              </Box>
            )}

            {Boolean(documents.length) && (
              <Box>
                <Typography sx={{ fontWeight: 700, color: "#101828", mb: 1 }}>
                  Documents ({documents.length})
                </Typography>
                <Box sx={{ display: "grid", gap: 1 }}>
                  {documents.map((document, index) => (
                    <Box
                      key={
                        document.documentId ??
                        document.id ??
                        document.fileName ??
                        index
                      }
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        border: "1px solid #EAECF0",
                        borderRadius: "10px",
                        px: 1.5,
                        py: 1.25,
                        gap: 1.5,
                        bgcolor: "#FCFCFD",
                      }}
                    >
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, minWidth: 0 }}>
                        <Box
                          sx={{
                            width: 34,
                            height: 34,
                            borderRadius: "8px",
                            bgcolor: "#EBF5FF",
                            color: "#1570EF",
                            display: "grid",
                            placeItems: "center",
                            flexShrink: 0,
                          }}
                        >
                          <FileTextIcon sx={{ fontSize: 17 }} />
                        </Box>
                        <Box sx={{ minWidth: 0 }}>
                          <Typography
                            variant="body2"
                            sx={{ color: "#344054", fontWeight: 600, overflowWrap: "anywhere" }}
                          >
                            {document.fileName ||
                              document.originalFileName ||
                              "Document"}
                          </Typography>
                          <Typography variant="caption" sx={{ color: "#667085" }}>
                            {[formatFileSize(document.fileSize), humanizeStatus(document.historyAction)]
                              .filter(Boolean)
                              .join(" | ")}
                          </Typography>
                        </Box>
                      </Box>
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<DownloadIcon sx={{ fontSize: 14 }} />}
                        onClick={() => handleDownload(document)}
                        sx={{ color: "#1570EF", borderColor: "#B2DDFF", flexShrink: 0 }}
                      >
                        Download
                      </Button>
                    </Box>
                  ))}
                </Box>
              </Box>
            )}

            {Boolean(history.length) && (
              <Box>
                <Typography sx={{ fontWeight: 700, color: "#101828", mb: 1 }}>
                  History
                </Typography>
                <Box sx={{ display: "grid", gap: 1 }}>
                  {history.map((entry, index) => (
                    <Box
                      key={entry.id ?? index}
                      sx={{
                        border: "1px solid #EAECF0",
                        borderRadius: "8px",
                        px: 1.5,
                        py: 1,
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          gap: 1,
                        }}
                      >
                        <Typography
                          variant="body2"
                          sx={{ fontWeight: 700, color: "#344054" }}
                        >
                          {humanizeStatus(
                            entry.action || entry.decision || entry.status || "Update",
                          )}
                        </Typography>
                        <Typography variant="caption" sx={{ color: "#98A2B3" }}>
                          {formatDateTime(
                            entry.actionAt ||
                              entry.historyDate ||
                              entry.createdAt ||
                              entry.timestamp,
                          )}
                        </Typography>
                      </Box>
                      <Typography variant="caption" sx={{ color: "#667085" }}>
                        {entry.performedBy || entry.byUser || entry.userName || ""}
                      </Typography>
                      {(entry.remarks || entry.comments) && (
                        <Typography
                          variant="body2"
                          sx={{ color: "#475467", mt: 0.5 }}
                        >
                          {htmlToPlainText(entry.remarks || entry.comments)}
                        </Typography>
                      )}
                    </Box>
                  ))}
                </Box>
              </Box>
            )}

            {renderActions && (
              <>
                <Divider />
                {renderActions({
                  activity,
                  menuId,
                  onRefetch: refetch,
                  onDone: onClose,
                })}
              </>
            )}
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
}

CertifiedActivityDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  module: PropTypes.string.isRequired,
  activityId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  menuId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  title: PropTypes.string,
  letterTitle: PropTypes.string,
  showOfficialLetter: PropTypes.bool,
  renderFields: PropTypes.func,
  renderActions: PropTypes.func,
};
