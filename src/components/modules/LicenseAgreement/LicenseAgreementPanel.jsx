import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  CloudUploadOutlined,
  DownloadOutlined,
  VisibilityOutlined,
} from "@mui/icons-material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNotifications } from "@toolpad/core";
import PropTypes from "prop-types";
import { useEffect, useMemo, useState } from "react";
import {
  getLicenseAgreementPdfUrl,
  saveLicenseAgreement,
} from "../../../api/dashboard/licenseAgreement";
import {
  downloadAuthenticatedFile,
  viewAuthenticatedFile,
} from "../../../helper/authenticatedFile";
import { decryptPayload } from "../../../helper/encryptPayload";

const MAX_PDF_BYTES = 20 * 1024 * 1024;

const toDateInput = (value) => (value ? String(value).slice(0, 10) : "");

const formatDate = (value, includeTime = false) => {
  if (!value) return "-";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  const formattedDate = [
    String(parsed.getDate()).padStart(2, "0"),
    parsed.toLocaleString("en-US", { month: "short" }),
    parsed.getFullYear(),
  ].join("-");
  if (!includeTime) return formattedDate;
  return `${formattedDate} ${parsed.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  })}`;
};

const readPdfAsBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Unable to read the selected PDF."));
    reader.readAsDataURL(file);
  });

export default function LicenseAgreementPanel({
  applicationId,
  data,
  isLoading = false,
  isError = false,
  errorMessage = "",
}) {
  const notifications = useNotifications();
  const queryClient = useQueryClient();
  const agreement = data?.agreement || null;
  const isCompleted = agreement?.status === "Completed";
  const canEdit = data?.canEdit === true && !isCompleted;
  const [serialNo, setSerialNo] = useState("");
  const [validFrom, setValidFrom] = useState("");
  const [validTo, setValidTo] = useState("");
  const [attachment, setAttachment] = useState(null);
  const [fileBusy, setFileBusy] = useState("");

  useEffect(() => {
    setSerialNo(agreement?.serialNo || "");
    setValidFrom(toDateInput(agreement?.validFrom));
    setValidTo(toDateInput(agreement?.validTo));
    setAttachment(null);
  }, [agreement?.id, agreement?.serialNo, agreement?.validFrom, agreement?.validTo]);

  const validationMessage = useMemo(() => {
    if (!serialNo.trim()) return "Serial No is required.";
    if (serialNo.trim().length > 50) return "Serial No cannot exceed 50 characters.";
    if (!validFrom || !validTo) return "Valid From and Valid To are required.";
    if (validTo < validFrom) return "Valid To cannot be earlier than Valid From.";
    if (!agreement && !attachment) return "Signed agreement PDF is required.";
    return "";
  }, [agreement, attachment, serialNo, validFrom, validTo]);

  const { mutateAsync: saveAgreement, isPending: isSaving } = useMutation({
    mutationFn: saveLicenseAgreement,
  });

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const isPdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");
    if (!isPdf) {
      notifications.show("The license agreement must be a PDF file.", {
        severity: "error",
      });
      return;
    }
    if (file.size > MAX_PDF_BYTES) {
      notifications.show("The license agreement must not exceed 20 MB.", {
        severity: "error",
      });
      return;
    }
    setAttachment(file);
  };

  const handleSave = async () => {
    if (validationMessage) {
      notifications.show(validationMessage, { severity: "error" });
      return;
    }

    try {
      const payload = {
        serialNo: serialNo.trim(),
        validFrom,
        validTo,
      };
      if (attachment) {
        payload.attachment = {
          fileName: attachment.name,
          fileBase64: await readPdfAsBase64(attachment),
        };
      }
      const response = await saveAgreement({ applicationId, ...payload });
      const responsePayload = decryptPayload(response?.data);
      if (String(responsePayload?.statusCode) !== "200") {
        throw new Error(
          responsePayload?.message || "Unable to save the license agreement.",
        );
      }
      notifications.show(
        responsePayload?.message || "License agreement saved successfully.",
        { severity: "success" },
      );
      setAttachment(null);
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["license-agreement", { applicationId }],
        }),
        queryClient.invalidateQueries({
          queryKey: ["dashboard-menu-applications"],
        }),
      ]);
    } catch (error) {
      const payload = decryptPayload(error?.response?.data);
      notifications.show(
        payload?.message || error?.message || "Unable to save the license agreement.",
        { severity: "error" },
      );
    }
  };

  const handleFile = async (mode) => {
    const url = agreement?.fileUrl || getLicenseAgreementPdfUrl(applicationId);
    setFileBusy(mode);
    try {
      if (mode === "download") {
        await downloadAuthenticatedFile(
          url,
          agreement?.fileName || `license-agreement-${applicationId}.pdf`,
        );
      } else {
        await viewAuthenticatedFile(url);
      }
    } catch (error) {
      notifications.show(
        error?.response?.data?.message || "Unable to open the license agreement.",
        { severity: "error" },
      );
    } finally {
      setFileBusy("");
    }
  };

  if (isLoading) {
    return (
      <Box className="license-agreement__loading">
        <CircularProgress />
      </Box>
    );
  }
  if (isError) {
    return (
      <Alert severity="error">
        {errorMessage || "Unable to load the license agreement."}
      </Alert>
    );
  }

  return (
    <Box className="license-agreement">
      <Box className="license-agreement__heading">
        <Box>
          <Typography variant="h6" fontWeight={700}>
            Signed License Agreement
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Agreement details and signed PDF for this investment application.
          </Typography>
        </Box>
        <Chip
          label={agreement?.status || "Not Saved"}
          color={isCompleted ? "success" : agreement ? "warning" : "default"}
          variant={agreement ? "filled" : "outlined"}
        />
      </Box>

      {!agreement && (
        <Alert severity="warning">
          Save the license agreement before approving this workflow step.
        </Alert>
      )}

      <Paper className="license-agreement__form-card" variant="outlined">
        {canEdit ? (
          <Box className="license-agreement__form-grid">
            <TextField
              label="Serial No"
              required
              value={serialNo}
              onChange={(event) => setSerialNo(event.target.value)}
              inputProps={{ maxLength: 50 }}
              helperText={`${serialNo.length}/50 characters`}
            />
            <TextField
              label="Valid From"
              type="date"
              required
              value={validFrom}
              onChange={(event) => setValidFrom(event.target.value)}
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              label="Valid To"
              type="date"
              required
              value={validTo}
              onChange={(event) => setValidTo(event.target.value)}
              inputProps={{ min: validFrom || undefined }}
              InputLabelProps={{ shrink: true }}
            />
          </Box>
        ) : (
          <Box className="license-agreement__form-grid">
            {[
              ["Serial No", agreement?.serialNo],
              ["Valid From", formatDate(agreement?.validFrom)],
              ["Valid To", formatDate(agreement?.validTo)],
            ].map(([label, value]) => (
              <Box className="license-agreement__detail" key={label}>
                <Typography variant="caption" color="text.secondary">
                  {label}
                </Typography>
                <Typography fontWeight={700}>{value || "-"}</Typography>
              </Box>
            ))}
          </Box>
        )}

        <Box className="license-agreement__file-row">
          <Box>
            <Typography fontWeight={700}>Signed Agreement PDF</Typography>
            <Typography variant="body2" color="text.secondary">
              {attachment?.name || agreement?.fileName || "No PDF uploaded"}
            </Typography>
            {canEdit && (
              <Typography variant="caption" color="text.secondary">
                PDF only, maximum 20 MB. A new file replaces the saved PDF.
              </Typography>
            )}
          </Box>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
            {agreement && (
              <>
                <Button
                  variant="outlined"
                  startIcon={<VisibilityOutlined />}
                  disabled={Boolean(fileBusy)}
                  onClick={() => handleFile("view")}
                >
                  View
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<DownloadOutlined />}
                  disabled={Boolean(fileBusy)}
                  onClick={() => handleFile("download")}
                >
                  Download
                </Button>
              </>
            )}
            {canEdit && (
              <Button
                component="label"
                variant="outlined"
                startIcon={<CloudUploadOutlined />}
              >
                {agreement ? "Replace PDF" : "Upload PDF"}
                <input
                  hidden
                  type="file"
                  accept=".pdf,application/pdf"
                  onChange={handleFileChange}
                />
              </Button>
            )}
          </Stack>
        </Box>

        {canEdit && (
          <Box className="license-agreement__save-row">
            <Button
              variant="contained"
              onClick={handleSave}
              disabled={isSaving || Boolean(validationMessage)}
            >
              {isSaving ? "Saving..." : agreement ? "Update Agreement" : "Save Agreement"}
            </Button>
          </Box>
        )}
      </Paper>

      {isCompleted && (
        <Paper className="license-agreement__completion" variant="outlined">
          <Box>
            <Typography variant="caption" color="text.secondary">
              Completed By
            </Typography>
            <Typography fontWeight={700}>
              {agreement.completedByName || "-"}
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Completed On
            </Typography>
            <Typography fontWeight={700}>
              {formatDate(agreement.completedAt, true)}
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Validity
            </Typography>
            <Typography fontWeight={700}>
              {formatDate(agreement.validFrom)} – {formatDate(agreement.validTo)}
            </Typography>
          </Box>
        </Paper>
      )}
    </Box>
  );
}

LicenseAgreementPanel.propTypes = {
  applicationId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  data: PropTypes.object,
  isLoading: PropTypes.bool,
  isError: PropTypes.bool,
  errorMessage: PropTypes.string,
};
