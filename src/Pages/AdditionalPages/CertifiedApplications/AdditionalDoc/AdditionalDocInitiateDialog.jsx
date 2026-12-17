import PropTypes from "prop-types";
import { useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";
import { Add as PlusIcon, Delete as Trash2Icon, Close as CloseIcon } from "@mui/icons-material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNotifications } from "@toolpad/core";
import {
  CERTIFIED_MODULES,
  createCertifiedActivity,
} from "../../../../api/certifiedApplications";
import { getApiErrorMessage } from "../certifiedApplicationsUtils";

const emptyDocument = () => ({ documentName: "" });

export default function AdditionalDocInitiateDialog({
  open,
  onClose,
  application,
  menuId,
  onCreated,
}) {
  const queryClient = useQueryClient();
  const notifications = useNotifications();
  const [requestText, setRequestText] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [documents, setDocuments] = useState([emptyDocument()]);

  const reset = () => {
    setRequestText("");
    setDueDate("");
    setDocuments([emptyDocument()]);
  };

  const { mutate: submit, isPending } = useMutation({
    mutationFn: (payload) =>
      createCertifiedActivity(CERTIFIED_MODULES.additionalDocuments, payload),
    onSuccess: () => {
      notifications.show("Additional document request created.", {
        severity: "success",
      });
      queryClient.invalidateQueries({ queryKey: ["certified-applications"] });
      queryClient.invalidateQueries({
        queryKey: ["certified-application-activities"],
      });
      reset();
      onCreated?.();
    },
    onError: (error) => {
      notifications.show(
        getApiErrorMessage(error, "Unable to create the request."),
        { severity: "error" },
      );
    },
  });

  const handleClose = () => {
    if (isPending) return;
    reset();
    onClose();
  };

  const handleSubmit = () => {
    submit({
      menuId,
      applicationHeaderId: application?.applicationHeaderId ?? application?.id,
      requestText,
      dueDate: dueDate || null,
      documents: documents
        .filter((document) => document.documentName.trim())
        .map((document) => ({
          documentName: document.documentName.trim(),
          documentTypeId: null,
        })),
    });
  };

  const canSubmit =
    requestText.trim() &&
    documents.some((document) => document.documentName.trim());

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontWeight: 700,
        }}
      >
        New Additional Document Request
        <IconButton size="small" onClick={handleClose}>
          <CloseIcon sx={{ fontSize: 18 }} />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers sx={{ display: "grid", gap: 2 }}>
        <Typography variant="body2" sx={{ color: "#667085" }}>
          Application: <strong>{application?.applicationNo || "--"}</strong>
        </Typography>

        <TextField
          label="Request Details"
          required
          multiline
          minRows={3}
          fullWidth
          value={requestText}
          onChange={(event) => setRequestText(event.target.value)}
        />

        <TextField
          label="Due Date"
          type="date"
          fullWidth
          value={dueDate}
          onChange={(event) => setDueDate(event.target.value)}
          InputLabelProps={{ shrink: true }}
        />

        <Box>
          <Typography sx={{ fontWeight: 700, color: "#101828", mb: 1 }}>
            Requested Documents
          </Typography>
          {documents.map((document, index) => (
            <Box
              key={index}
              sx={{ display: "flex", gap: 1, alignItems: "center", mb: 1 }}
            >
              <TextField
                label={`Document ${index + 1}`}
                size="small"
                fullWidth
                value={document.documentName}
                onChange={(event) =>
                  setDocuments((current) =>
                    current.map((item, itemIndex) =>
                      itemIndex === index
                        ? { ...item, documentName: event.target.value }
                        : item,
                    ),
                  )
                }
              />
              <IconButton
                size="small"
                disabled={documents.length === 1}
                onClick={() =>
                  setDocuments((current) =>
                    current.filter((_, itemIndex) => itemIndex !== index),
                  )
                }
              >
                <Trash2Icon sx={{ fontSize: 16 }} />
              </IconButton>
            </Box>
          ))}
          <Button
            size="small"
            startIcon={<PlusIcon sx={{ fontSize: 14 }} />}
            onClick={() =>
              setDocuments((current) => [...current, emptyDocument()])
            }
            sx={{ color: "#1570EF" }}
          >
            Add Document
          </Button>
        </Box>
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button onClick={handleClose} disabled={isPending}>
          Cancel
        </Button>
        <Button
          variant="contained"
          disabled={!canSubmit || isPending}
          onClick={handleSubmit}
          sx={{ bgcolor: "#1570EF", "&:hover": { bgcolor: "#1849A9" } }}
        >
          {isPending ? "Submitting..." : "Submit Request"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

AdditionalDocInitiateDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  application: PropTypes.object,
  menuId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onCreated: PropTypes.func,
};
