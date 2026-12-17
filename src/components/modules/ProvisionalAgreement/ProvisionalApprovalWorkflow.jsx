import {
  Alert,
  Box,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import PropTypes from "prop-types";
import { useEffect, useMemo, useState } from "react";

const noop = () => {};
const optionValue = (item) =>
  typeof item === "string"
    ? item
    : item?.status ?? item?.code ?? item?.value ?? item?.name ?? item?.id ?? "";
const optionLabel = (item) =>
  typeof item === "string"
    ? item
    : item?.label ?? item?.name ?? item?.status ?? String(optionValue(item));

export default function ProvisionalApprovalWorkflow({
  letter,
  readOnly = false,
  onDecisionChange = noop,
}) {
  const [status, setStatus] = useState("");
  const [remarks, setRemarks] = useState("");
  const [targetWorkflowDetailId, setTargetWorkflowDetailId] = useState("");
  const statuses = Array.isArray(letter?.allowedStatuses)
    ? letter.allowedStatuses
    : [];
  const targets = Array.isArray(letter?.clarificationTargets)
    ? letter.clarificationTargets
    : [];
  const isClarification = String(status).toLowerCase() === "clarification";

  const history = useMemo(() => {
    if (Array.isArray(letter?.history)) return letter.history;
    return letter?.history?.data || letter?.history?.items || [];
  }, [letter?.history]);

  useEffect(() => {
    onDecisionChange({
      status,
      remarks: remarks.trim(),
      targetWorkflowDetailId: targetWorkflowDetailId
        ? Number(targetWorkflowDetailId)
        : null,
      isValid: Boolean(
        status && remarks.trim() && (!isClarification || targetWorkflowDetailId),
      ),
    });
  }, [isClarification, onDecisionChange, remarks, status, targetWorkflowDetailId]);

  const handleStatusChange = (event) => {
    setStatus(event.target.value);
    setTargetWorkflowDetailId("");
  };

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 5fr) minmax(320px, 4fr)" },
        minHeight: "58vh",
      }}
    >
      <Box sx={{ p: 2, pr: { lg: 3 }, borderRight: { lg: "1px solid #EAECF0" } }}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          Workflow Action
        </Typography>

        {letter?.currentAssignee && (
          <Alert severity="info" sx={{ mb: 2 }}>
            Current assignee: {letter.currentAssignee.userName || letter.currentAssignee.name || letter.currentAssigneeName || "Assigned officer"}
          </Alert>
        )}
        {letter?.clarification && (
          <Alert severity="warning" sx={{ mb: 2 }}>
            {letter.clarification.remarks || letter.clarification.message || "Clarification is pending."}
          </Alert>
        )}

        <TextField
          fullWidth
          multiline
          minRows={8}
          label="Remarks"
          required
          value={remarks}
          onChange={(event) => setRemarks(event.target.value)}
          disabled={readOnly}
          placeholder="Enter workflow remarks..."
          sx={{ mb: 2 }}
        />

        <FormControl fullWidth required disabled={readOnly} sx={{ mb: 2 }}>
          <InputLabel id="provisional-status-label">Status</InputLabel>
          <Select
            labelId="provisional-status-label"
            label="Status"
            value={status}
            onChange={handleStatusChange}
          >
            {statuses.map((item) => (
              <MenuItem key={String(optionValue(item))} value={optionValue(item)}>
                {optionLabel(item)}
              </MenuItem>
            ))}
          </Select>
          {statuses.length === 0 && (
            <FormHelperText>No statuses are available for this step.</FormHelperText>
          )}
        </FormControl>

        {isClarification && (
          <FormControl fullWidth required disabled={readOnly}>
            <InputLabel id="provisional-target-label">Clarification To</InputLabel>
            <Select
              labelId="provisional-target-label"
              label="Clarification To"
              value={targetWorkflowDetailId}
              onChange={(event) => setTargetWorkflowDetailId(event.target.value)}
            >
              {targets.map((target) => {
                const id =
                  target.workflowDetailId ??
                  target.targetWorkflowDetailId ??
                  target.id ??
                  target.userId;
                const label = [
                  target.stage,
                  target.userName || target.name,
                  target.designation,
                ]
                  .filter(Boolean)
                  .join(" - ");
                return (
                  <MenuItem key={String(id)} value={String(id)}>
                    {label || `Officer ${id}`}
                  </MenuItem>
                );
              })}
            </Select>
            {targets.length === 0 && (
              <FormHelperText>No clarification targets are available.</FormHelperText>
            )}
          </FormControl>
        )}
      </Box>

      <Box sx={{ p: 2, pl: { lg: 3 }, maxHeight: "62vh", overflowY: "auto" }}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          Workflow History
        </Typography>
        {history.length === 0 ? (
          <Typography color="text.secondary">No workflow history is available.</Typography>
        ) : (
          <Box sx={{ display: "grid", gap: 1.25 }}>
            {history.map((item, index) => (
              <Box
                key={item.id || item.historyId || index}
                sx={{ border: "1px solid #EAECF0", borderRadius: 2, p: 1.5 }}
              >
                <Typography sx={{ fontWeight: 700 }}>
                  {item.actionName || item.action || item.status || "Workflow update"}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {[item.actionUserName || item.actorUserName || item.userName, item.actionDate ? new Date(item.actionDate).toLocaleString() : ""]
                    .filter(Boolean)
                    .join(" • ")}
                </Typography>
                {item.remarks && <Typography sx={{ mt: 1 }}>{item.remarks}</Typography>}
              </Box>
            ))}
          </Box>
        )}
      </Box>
    </Box>
  );
}

ProvisionalApprovalWorkflow.propTypes = {
  letter: PropTypes.object,
  readOnly: PropTypes.bool,
  onDecisionChange: PropTypes.func,
};
