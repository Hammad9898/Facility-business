import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNotifications } from "@toolpad/core";
import { Alert, Box, Button, CircularProgress, Tab, Tabs } from "@mui/material";
import PropTypes from "prop-types";
import { useMemo, useRef, useState } from "react";
import { Col } from "reactstrap";
import {
  getApplicationReview,
  submitInvestmentProposalAction,
} from "../../../api/dashboard/investmentWorkflow";
import { decryptPayload, resolvePayloadData } from "../../../helper/encryptPayload";
import UIDialog from "../../elements/Dialog";
import ApplicationInfo from "../ModalInsideModule/ApplicationInfo";
import Document from "../ModalInsideModule/Document";
import InitialScrutiny from "../ModalInsideModule/InitialScrutiny";
import Workflow from "../ModalInsideModule/WorkFlow";

const createIdempotencyKey = () =>
  globalThis.crypto?.randomUUID?.() ||
  `${Date.now()}-${Math.random().toString(16).slice(2)}`;

export default function ReviewStageDialog({
  open,
  setOpen,
  refetch = () => {},
  subtitle,
  date,
  formId,
  workflowTaskId,
  canTakeAction = false,
}) {
  const notifications = useNotifications();
  const queryClient = useQueryClient();
  const [tab, setTab] = useState(0);
  const [hideScrollbar, setHideScrollbar] = useState(false);
  const [decision, setDecision] = useState({ isValid: false });
  const idempotencyRef = useRef({ signature: "", key: "" });

  const {
    data: reviewResponse,
    isFetching: isReviewLoading,
    isError: isReviewError,
  } = useQuery({
    queryKey: ["investment-proposal-review", { applicationId: formId }],
    queryFn: getApplicationReview,
    enabled: open && formId != null,
    retry: false,
    refetchOnWindowFocus: false,
  });
  const reviewData = useMemo(
    () => reviewResponse ? resolvePayloadData(reviewResponse.data) : null,
    [reviewResponse],
  );
  const currentWorkflowTaskId =
    reviewData?.documentWorkflowDetailId ??
    reviewData?.workflowTaskId ??
    reviewData?.currentWorkflowTaskId ??
    reviewData?.currentTask?.documentWorkflowDetailId ??
    reviewData?.currentTask?.id ??
    workflowTaskId;
  const effectiveCanTakeAction =
    reviewData?.canTakeAction ??
    reviewData?.currentTask?.canTakeAction ??
    canTakeAction;

  const { mutateAsync: submitAction, isPending } = useMutation({
    mutationFn: submitInvestmentProposalAction,
  });

  const handleSubmit = async () => {
    if (!decision.isValid) {
      notifications.show("Status, remarks and required officer are mandatory.", {
        severity: "error",
      });
      return;
    }
    if (currentWorkflowTaskId == null) {
      notifications.show("Current workflow task is not available.", {
        severity: "error",
      });
      return;
    }

    const corePayload = {
      workflowTaskId: Number(currentWorkflowTaskId),
      status: decision.status,
      remarks: decision.remarks,
      ...(decision.status !== "Reject" &&
      decision.targetWorkflowDetailId != null
        ? { targetWorkflowDetailId: decision.targetWorkflowDetailId }
        : {}),
    };
    const signature = JSON.stringify(corePayload);
    if (idempotencyRef.current.signature !== signature) {
      idempotencyRef.current = { signature, key: createIdempotencyKey() };
    }

    try {
      const response = await submitAction({
        applicationId: formId,
        ...corePayload,
        idempotencyKey: idempotencyRef.current.key,
      });
      const payload = decryptPayload(response?.data);
      if (String(payload?.statusCode) !== "200") {
        throw new Error(payload?.message || "Unable to complete workflow action.");
      }
      const result = payload?.data;
      const resultLabel = [result?.action, result?.status]
        .filter(Boolean)
        .join(" - ");
      notifications.show(
        [
          payload?.message || `${decision.status} completed successfully.`,
          resultLabel ? `Result: ${resultLabel}` : "",
        ]
          .filter(Boolean)
          .join(" "),
        { severity: "success" },
      );
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["dashboard-menu-applications"] }),
        queryClient.invalidateQueries({ queryKey: ["investment-proposal-review"] }),
        queryClient.invalidateQueries({ queryKey: ["investment-proposal-history"] }),
        queryClient.invalidateQueries({ queryKey: ["investment-proposal-note-sheet"] }),
        queryClient.invalidateQueries({ queryKey: ["investment-proposal-next-step-officers"] }),
        queryClient.invalidateQueries({ queryKey: ["investment-proposal-previous-step-officers"] }),
        queryClient.invalidateQueries({ queryKey: ["investment-proposal-tracking"] }),
      ]);
      setOpen(false);
      await refetch();
    } catch (error) {
      const payload = decryptPayload(error?.response?.data);
      if (error?.response?.status === 409) {
        await Promise.all([
          queryClient.invalidateQueries({
            queryKey: ["investment-proposal-review", { applicationId: formId }],
          }),
          queryClient.invalidateQueries({ queryKey: ["dashboard-menu-applications"] }),
          queryClient.invalidateQueries({ queryKey: ["investment-proposal-next-step-officers"] }),
          queryClient.invalidateQueries({ queryKey: ["investment-proposal-previous-step-officers"] }),
        ]);
      }
      const statusMessages = {
        400: "Please review the workflow action details.",
        401: "Authentication is required.",
        403: "You do not have permission to action this application.",
        404: "The current workflow task was not found.",
        409: "This task has changed. The latest task has been refreshed.",
      };
      notifications.show(
        payload?.message ||
          error?.message ||
          statusMessages[error?.response?.status] ||
          "Unable to complete workflow action.",
        { severity: "error" },
      );
    }
  };

  const formattedDate = date
    ? new Date(date).toLocaleDateString(undefined, {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "";

  return (
    <UIDialog
      isopen={open}
      maxWidth="lg"
      onClose={() => setOpen(false)}
      subtitle={subtitle}
      date={formattedDate}
      dialogTitle="New Application"
      hideOverflow={hideScrollbar}
      actions={
        <div className="contact-section">
          <Button variant="outlined" className="cancel-button" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          {effectiveCanTakeAction && (
            <Button
              variant="contained"
              className="submit-button"
              onClick={tab < 3 ? () => setTab(tab + 1) : handleSubmit}
              disabled={isPending || (tab === 3 && !decision.isValid)}
            >
              {tab < 3 ? "Next" : isPending ? "Submitting..." : "Submit"}
            </Button>
          )}
        </div>
      }
      PaperProps={{ style: { maxHeight: "90vh", overflow: "hidden" } }}
    >
      <Col lg={12}>
        <Box sx={{ borderBottom: 1, borderColor: "divider", position: "sticky", top: 0, bgcolor: "background.paper", zIndex: 10 }}>
          <Tabs value={tab} onChange={(_event, value) => setTab(value)} variant="scrollable" scrollButtons="auto">
            <Tab label="Application Info" />
            <Tab label="Document" />
            <Tab label="Initial Scrutiny" />
            <Tab label="Workflow" />
          </Tabs>
        </Box>
        {isReviewLoading && (
          <Box sx={{ minHeight: 320, display: "grid", placeItems: "center" }}>
            <CircularProgress />
          </Box>
        )}
        {isReviewError && <Alert severity="error">Unable to load application details.</Alert>}
        {!isReviewLoading && !isReviewError && (
          <>
            {tab === 0 && <Box sx={{ p: 3 }}>
              <ApplicationInfo onToggleScrollbar={setHideScrollbar} reviewData={reviewData} />
            </Box>}
            {tab === 1 && <Box sx={{ p: 3 }}><Document applicationId={formId} /></Box>}
            {tab === 2 && <Box sx={{ p: 3 }}>
              <InitialScrutiny applicationId={formId} readOnly />
            </Box>}
            {tab === 3 && <Box sx={{ p: 3 }}>
              <Workflow
                applicationId={formId}
                readOnly={!effectiveCanTakeAction}
                showAllocation={false}
                showScrutinyDecision={effectiveCanTakeAction}
                onDecisionChange={setDecision}
              />
            </Box>}
          </>
        )}
      </Col>
    </UIDialog>
  );
}

ReviewStageDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  setOpen: PropTypes.func.isRequired,
  refetch: PropTypes.func,
  subtitle: PropTypes.string,
  date: PropTypes.string,
  formId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  workflowTaskId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  canTakeAction: PropTypes.bool,
};
