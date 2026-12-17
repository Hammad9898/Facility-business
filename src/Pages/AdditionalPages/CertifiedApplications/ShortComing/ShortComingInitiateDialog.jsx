import PropTypes from "prop-types";
import { useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";
import { Close as CloseIcon } from "@mui/icons-material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNotifications } from "@toolpad/core";
import {
  CERTIFIED_MODULES,
  createCertifiedActivity,
} from "../../../../api/certifiedApplications";
import { getApiErrorMessage } from "../certifiedApplicationsUtils";

export default function ShortComingInitiateDialog({
  open,
  onClose,
  application,
  menuId,
  onCreated,
}) {
  const queryClient = useQueryClient();
  const notifications = useNotifications();
  const [noticeText, setNoticeText] = useState("");
  const [dueDate, setDueDate] = useState("");

  const reset = () => {
    setNoticeText("");
    setDueDate("");
  };

  const { mutate: submit, isPending } = useMutation({
    mutationFn: (payload) =>
      createCertifiedActivity(CERTIFIED_MODULES.shortComing, payload),
    onSuccess: () => {
      notifications.show("Shortcoming notice created.", {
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
        getApiErrorMessage(error, "Unable to create the notice."),
        { severity: "error" },
      );
    },
  });

  const handleClose = () => {
    if (isPending) return;
    reset();
    onClose();
  };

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
        New Shortcoming Notice
        <IconButton size="small" onClick={handleClose}>
          <CloseIcon sx={{ fontSize: 18 }} />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers sx={{ display: "grid", gap: 2 }}>
        <Typography variant="body2" sx={{ color: "#667085" }}>
          Application: <strong>{application?.applicationNo || "--"}</strong>
        </Typography>

        <TextField
          label="Notice Text"
          required
          multiline
          minRows={4}
          fullWidth
          value={noticeText}
          onChange={(event) => setNoticeText(event.target.value)}
        />

        <TextField
          label="Due Date"
          type="date"
          fullWidth
          value={dueDate}
          onChange={(event) => setDueDate(event.target.value)}
          InputLabelProps={{ shrink: true }}
        />
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button onClick={handleClose} disabled={isPending}>
          Cancel
        </Button>
        <Button
          variant="contained"
          disabled={!noticeText.trim() || isPending}
          onClick={() =>
            submit({
              menuId,
              applicationHeaderId:
                application?.applicationHeaderId ?? application?.id,
              noticeText,
              dueDate: dueDate || null,
            })
          }
          sx={{ bgcolor: "#1570EF", "&:hover": { bgcolor: "#1849A9" } }}
        >
          {isPending ? "Submitting..." : "Submit Notice"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

ShortComingInitiateDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  application: PropTypes.object,
  menuId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onCreated: PropTypes.func,
};
