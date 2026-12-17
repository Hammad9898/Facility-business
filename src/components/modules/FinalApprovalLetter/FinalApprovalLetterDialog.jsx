import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Tab,
  Tabs,
} from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNotifications } from "@toolpad/core";
import PropTypes from "prop-types";
import { useEffect, useMemo, useState } from "react";
import { Col } from "reactstrap";
import {
  forwardFinalApprovalLetter,
  getFinalApprovalLetter,
} from "../../../api/dashboard/finalApprovalLetter";
import {
  getApplicationReview,
  getProvisionalApprovalLetter,
} from "../../../api/dashboard/investmentWorkflow";
import { decryptPayload, resolvePayloadData } from "../../../helper/encryptPayload";
import UIDialog from "../../elements/Dialog";
import ApplicationInfo from "../ModalInsideModule/ApplicationInfo";
import Document from "../ModalInsideModule/Document";
import InitialScrutiny from "../ModalInsideModule/InitialScrutiny";
import ProvisionalApproval from "../ModalInsideModule/ProvisionalApproval";
import Workflow from "../ModalInsideModule/Workflow";
import FinalApprovalLetterEditor from "./FinalApprovalLetterEditor";
import ReadOnlyAllotment from "./ReadOnlyAllotment";
import ReadOnlyPayment from "./ReadOnlyPayment";
import "./index.css";

const TAB_COUNT = 8;

const formatDate = (value) => {
  if (!value) return "";
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime())
    ? value
    : parsed.toLocaleDateString(undefined, {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
};

const createIdempotencyKey = () =>
  globalThis.crypto?.randomUUID?.() ||
  `${Date.now()}-${Math.random().toString(16).slice(2)}`;

export default function FinalApprovalLetterDialog({
  open,
  setOpen,
  refetch = () => {},
  subtitle,
  date,
  formId,
  applicationNumber,
  canTakeAction = false,
}) {
  const notifications = useNotifications();
  const queryClient = useQueryClient();
  const [tab, setTab] = useState(0);
  const [hideScrollbar, setHideScrollbar] = useState(false);
  const [letterBody, setLetterBody] = useState("");
  const [decision, setDecision] = useState({ isValid: false });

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
    () =>
      reviewResponse ? resolvePayloadData(reviewResponse.data) : null,
    [reviewResponse],
  );

  const {
    data: letterResponse,
    isFetching: isLetterLoading,
    isError: isLetterError,
    error: letterError,
    refetch: refetchLetter,
  } = useQuery({
    queryKey: ["final-approval-letter", { applicationId: formId }],
    queryFn: getFinalApprovalLetter,
    enabled: open && formId != null,
    retry: false,
    refetchOnWindowFocus: false,
  });
  const letter = useMemo(
    () => (letterResponse ? resolvePayloadData(letterResponse.data) : null),
    [letterResponse],
  );

  const {
    data: provisionalResponse,
    isFetching: isProvisionalLoading,
    isError: isProvisionalError,
  } = useQuery({
    queryKey: ["provisional-approval-letter", { applicationId: formId }],
    queryFn: getProvisionalApprovalLetter,
    enabled: open && tab === 4 && formId != null,
    retry: false,
    refetchOnWindowFocus: false,
  });
  const provisionalLetter = useMemo(
    () =>
      provisionalResponse
        ? resolvePayloadData(provisionalResponse.data)
        : null,
    [provisionalResponse],
  );

  useEffect(() => {
    setLetterBody(letter?.body || letter?.letterBody || "");
  }, [formId, letter?.body, letter?.letterBody]);

  useEffect(() => {
    if (tab !== 0) setHideScrollbar(false);
  }, [tab]);

  const effectiveCanForward =
    letter?.canForward ??
    reviewData?.canTakeAction ??
    reviewData?.currentTask?.canTakeAction ??
    canTakeAction;

  const { mutateAsync: forwardLetter, isPending: isSubmitting } = useMutation({
    mutationFn: forwardFinalApprovalLetter,
  });

  const handleSubmit = async () => {
    if (!decision.isValid) {
      notifications.show(
        "Select an allowed action and enter remarks. Clarification also requires a target officer.",
        { severity: "error" },
      );
      return;
    }

    try {
      const response = await forwardLetter({
        applicationId: formId,
        status: decision.status,
        remarks: decision.remarks,
        targetWorkflowDetailId:
          String(decision.status).toLowerCase() === "clarification"
            ? decision.targetWorkflowDetailId
            : null,
        letter:
          letter?.canEdit === true && letterBody
            ? { body: letterBody }
            : null,
        idempotencyKey: createIdempotencyKey(),
      });
      const payload = decryptPayload(response?.data);
      if (String(payload?.statusCode) !== "200") {
        throw new Error(payload?.message || "Unable to forward the final approval letter.");
      }

      notifications.show(
        payload?.message || "Final approval letter action completed.",
        { severity: "success" },
      );
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["dashboard-menu-applications"],
        }),
        queryClient.invalidateQueries({ queryKey: ["final-approval-letter"] }),
        queryClient.invalidateQueries({
          queryKey: ["final-approval-letter-revisions"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["investment-proposal-review"],
        }),
      ]);
      setOpen(false);
      await refetch();
    } catch (error) {
      const payload = decryptPayload(error?.response?.data);
      if (error?.response?.status === 409) {
        await refetchLetter();
        await queryClient.invalidateQueries({
          queryKey: ["dashboard-menu-applications"],
        });
      }
      notifications.show(
        payload?.message ||
          error?.message ||
          "Unable to complete the final approval action.",
        { severity: "error" },
      );
    }
  };

  const handlePrimaryAction = () => {
    if (tab < TAB_COUNT - 1) {
      setTab((current) => current + 1);
      return;
    }
    handleSubmit();
  };

  const headerSubtitle = [applicationNumber, subtitle].filter(Boolean).join(" | ");

  return (
    <UIDialog
      isopen={open}
      maxWidth="lg"
      onClose={() => setOpen(false)}
      subtitle={headerSubtitle}
      date={formatDate(date)}
      dialogTitle="Final Approval Letter"
      hideOverflow={hideScrollbar}
      loading={isSubmitting}
      PaperProps={{ className: "final-approval-dialog__paper" }}
      actions={
        <div className="contact-section">
          <Button
            variant="outlined"
            className="cancel-button"
            onClick={() => setOpen(false)}
          >
            Close
          </Button>
          {(tab < TAB_COUNT - 1 || effectiveCanForward) && (
            <Button
              variant="contained"
              className="submit-button"
              onClick={handlePrimaryAction}
              disabled={
                isSubmitting ||
                (tab === TAB_COUNT - 1 && !decision.isValid)
              }
            >
              {tab < TAB_COUNT - 1
                ? "Next"
                : isSubmitting
                  ? "Submitting..."
                  : "Submit Action"}
            </Button>
          )}
        </div>
      }
    >
      <Col lg={12} className="final-approval-dialog">
        <Box className="final-approval-dialog__tabs">
          <Tabs
            value={tab}
            onChange={(_event, nextTab) => setTab(nextTab)}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
          >
            <Tab label="Application Info" />
            <Tab label="Documents" />
            <Tab label="Initial Scrutiny" />
            <Tab label="Allotment" />
            <Tab label="Provisional Approval" />
            <Tab label="Payment" />
            <Tab label="Final Approval Letter" />
            <Tab label="Workflow" />
          </Tabs>
        </Box>

        {isReviewLoading && tab < 3 ? (
          <Box className="final-letter-loading">
            <CircularProgress />
          </Box>
        ) : isReviewError && tab < 3 ? (
          <Alert severity="error">Unable to load application details.</Alert>
        ) : (
          <>
            {tab === 0 && (
              <Box sx={{ p: 3 }}>
                <ApplicationInfo
                  onToggleScrollbar={setHideScrollbar}
                  reviewData={reviewData}
                />
              </Box>
            )}
            {tab === 1 && (
              <Box sx={{ p: 3 }}>
                <Document applicationId={formId} />
              </Box>
            )}
            {tab === 2 && (
              <Box sx={{ p: 3 }}>
                <InitialScrutiny applicationId={formId} readOnly />
              </Box>
            )}
          </>
        )}

        {tab === 3 && (
          <Box sx={{ p: { xs: 2, md: 3 } }}>
            <ReadOnlyAllotment applicationId={formId} enabled={tab === 3} />
          </Box>
        )}

        {tab === 4 && (
          <ProvisionalApproval
            applicationId={formId}
            letter={provisionalLetter}
            isLoading={isProvisionalLoading}
            isError={isProvisionalError}
            readOnly
            value={
              provisionalLetter?.body ||
              provisionalLetter?.letterBody ||
              ""
            }
          />
        )}

        {tab === 5 && (
          <Box sx={{ p: { xs: 2, md: 3 } }}>
            <ReadOnlyPayment
              applicationId={formId}
              applicationNumber={applicationNumber}
              enabled={tab === 5}
            />
          </Box>
        )}

        {tab === 6 && (
          <FinalApprovalLetterEditor
            applicationId={formId}
            letter={letter}
            isLoading={isLetterLoading}
            isError={isLetterError}
            value={letterBody}
            onChange={setLetterBody}
          />
        )}

        {tab === 7 && (
          <>
            {isLetterLoading ? (
              <Box className="final-letter-loading">
                <CircularProgress />
              </Box>
            ) : isLetterError ? (
              <Alert severity="error">
                {letterError?.response?.data?.message ||
                  "Unable to load Final Approval Letter permissions."}
              </Alert>
            ) : (
              <Box sx={{ p: 3 }}>
                <Workflow
                  applicationId={formId}
                  showAllocation={false}
                  showNoteSheet
                  showNoteSheetItems
                  showScrutinyDecision={effectiveCanForward}
                  decisionStatuses={letter?.allowedStatuses || []}
                  decisionTargets={letter?.clarificationTargets || []}
                  readOnly={!effectiveCanForward}
                  onDecisionChange={setDecision}
                />
              </Box>
            )}
          </>
        )}
      </Col>
    </UIDialog>
  );
}

FinalApprovalLetterDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  setOpen: PropTypes.func.isRequired,
  refetch: PropTypes.func,
  subtitle: PropTypes.string,
  date: PropTypes.string,
  formId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  applicationNumber: PropTypes.string,
  canTakeAction: PropTypes.bool,
};
